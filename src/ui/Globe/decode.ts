import type { Coordinates } from '../../content/places';

// What `scripts/map-data.js` writes. Every line is [x, y, dx, dy, …], in whole steps of 1/scale degree.
type EncodedLines = number[][];

export type WorldFile = { scale: number; land: EncodedLines; borders: EncodedLines };

export type DetailFile = {
    scale: number;
    pieces: { box: number[]; from: number; land: EncodedLines; borders: EncodedLines; country?: EncodedLines }[];
};

type Area = { type: 'MultiPolygon'; coordinates: Coordinates[][][] };
type Lines = { type: 'MultiLineString'; coordinates: Coordinates[][] };

export type WorldMap = { land: Area; borders: Lines };

export type DetailPiece = {
    // Painted first, to hide the coarse coast underneath.
    sea: { type: 'Polygon'; coordinates: Coordinates[][] };
    land: Area;
    borders: Lines;
    // The country the view is about, drawn darker.
    country?: Area;
    // Drawn once the map is zoomed in past this.
    from: number;
};

const decodeLine = (steps: number[], scale: number): Coordinates[] => {
    let x = 0;
    let y = 0;
    return Array.from({ length: steps.length / 2 }, (_, i): Coordinates => {
        x += steps[i * 2];
        y += steps[i * 2 + 1];
        return [x / scale, y / scale];
    });
};

const toLines = (lines: EncodedLines, scale: number): Lines => ({
    type: 'MultiLineString',
    coordinates: lines.map((line) => decodeLine(line, scale)),
});

const toArea = (rings: Coordinates[][]): Area => ({ type: 'MultiPolygon', coordinates: rings.map((ring) => [ring]) });

const edgeStep = 0.25;

// The globe draws the shortest way between two points, which bends away from the box's top and bottom edge. Points in
// between keep a cut coast on that edge.
const alongParallels = (ring: Coordinates[]): Coordinates[] =>
    ring.flatMap((point, i) => {
        const next = ring[i + 1];
        if (!next || Math.abs(point[1] - next[1]) >= 0.01) return [point];
        const count = Math.ceil(Math.abs(next[0] - point[0]) / edgeStep) || 1;
        return Array.from({ length: count }, (_, j): Coordinates => {
            const t = j / count;
            return [point[0] + (next[0] - point[0]) * t, point[1] + (next[1] - point[1]) * t];
        });
    });

const steps = (from: number, to: number): number[] =>
    Array.from({ length: Math.ceil((to - from) / edgeStep) }, (_, i) => from + i * edgeStep);

const boxRing = (box: number[], inset: number): Coordinates[] => {
    const [west, south, east, north] = [box[0] + inset, box[1] + inset, box[2] - inset, box[3] - inset];
    return [
        ...steps(west, east).map((x): Coordinates => [x, north]),
        ...steps(south, north).map((y): Coordinates => [east, south + north - y]),
        ...steps(west, east).map((x): Coordinates => [west + east - x, south]),
        ...steps(south, north).map((y): Coordinates => [west, y]),
        [west, north],
    ];
};

export const decodeWorld = ({ scale, land, borders }: WorldFile): WorldMap => ({
    land: toArea(land.map((ring) => decodeLine(ring, scale))),
    borders: toLines(borders, scale),
});

export const decodeDetail = ({ scale, pieces }: DetailFile): DetailPiece[] =>
    pieces.map(({ box, from, land, borders, country }) => ({
        // A piece that shows from far out ends inside the coarse land, so its sea stays short of its own edge.
        sea: { type: 'Polygon', coordinates: [boxRing(box, from < 9 ? 0.15 : 0)] },
        land: toArea(land.map((ring) => alongParallels(decodeLine(ring, scale)))),
        borders: toLines(borders, scale),
        ...(country && { country: toArea(country.map((ring) => decodeLine(ring, scale))) }),
        from,
    }));

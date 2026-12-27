export type Point = [x: number, y: number];

export type Box = {
    left: number;
    top: number;
    right: number;
    bottom: number;
    // The index of the label that may cover it.
    of?: number;
    // Nothing may cover the rest, but a thin line may cross a pin's or the car's box.
    letsLinesThrough?: true;
};

export type LabelRequest = {
    // The middle of the pin.
    x: number;
    y: number;
    // Of the text as drawn.
    width: number;
    isNamed: boolean;
    // One of the small dots, which a line may pass.
    isMinor: boolean;
    // Whether the name may stand further away, with a thin line to its pin.
    canStandOff: boolean;
};

export type LabelRoom = {
    width: number;
    height: number;
    pinRadius: number;
    // Points of the route or the trips, which no name may cover.
    lines: Point[];
    // With a car in play, every pin keeps room for it.
    hasCar: boolean;
};

// `x` is the left edge of the text and `y` its middle.
export type PlacedLabel = { index: number; x: number; y: number; line?: { from: Point; to: Point } };

export type Placement = { labels: PlacedLabel[]; taken: Box[] };

type Candidate = { x: number; y: number; line?: 'clear' | 'any' };

const boxAround = ([x, y]: Point, reach: number): Box => ({
    left: x - reach,
    top: y - reach,
    right: x + reach,
    bottom: y + reach,
});

const textBox = (x: number, y: number, width: number): Box => ({
    left: x - 2,
    top: y - 8,
    right: x + width + 2,
    bottom: y + 8,
});

const overlaps = (a: Box, b: Box): boolean =>
    a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

const holds = (box: Box, [x, y]: Point): boolean => x > box.left && x < box.right && y > box.top && y < box.bottom;

const reaches = [30, 46, 62];

const directions: Point[] = [
    [-1, 0],
    [-0.8, 0.6],
    [-0.8, -0.6],
    [0.8, 0.6],
    [0.8, -0.6],
    [0, 1],
    [0, -1],
];

// The best place first: beside the pin, below, above, at an angle, and only then further away.
const candidatesFor = ({ x, y, width, canStandOff }: LabelRequest, { pinRadius, hasCar }: LabelRoom): Candidate[] => {
    const gap = pinRadius + (hasCar ? 13 : 7);
    const rise = hasCar ? 25 : 17;
    const tuck = hasCar ? 0 : 2;
    const right = x + gap;
    const left = x - gap - width;
    const beside: Candidate[] = [
        { x: right, y },
        { x: left, y },
        { x: x - width / 2, y: y + rise },
        { x: x - width / 2, y: y - rise },
        { x: right - tuck, y: y - 12 },
        { x: right - tuck, y: y + 12 },
        { x: left + tuck, y: y - 12 },
        { x: left + tuck, y: y + 12 },
    ];
    if (!canStandOff) return beside;
    const away = reaches.flatMap((reach) =>
        directions.map(([dx, dy]) => ({
            x: x + reach * dx - (dx < 0 ? width : dx > 0 ? 0 : width / 2),
            y: y + reach * dy,
        })),
    );
    return [
        ...beside,
        ...away.map((place): Candidate => ({ ...place, line: 'clear' })),
        ...away.map((place): Candidate => ({ ...place, line: 'any' })),
    ];
};

const lineEnd = (label: LabelRequest, { x, y }: Candidate): Point => [
    Math.max(x, Math.min(x + label.width, label.x)),
    y,
];

/** Finds a free place for every name, in the order given: the first names get the best places. */
export const placeLabels = (requests: LabelRequest[], room: LabelRoom): Placement => {
    const { width, height, pinRadius, lines, hasCar } = room;
    const taken: Box[] = [
        ...requests.map(({ x, y }, of): Box => ({ ...boxAround([x, y], pinRadius), of, letsLinesThrough: true })),
        ...lines.map((point) => boxAround(point, 2)),
        ...(hasCar ? requests.map(({ x, y }): Box => ({ ...boxAround([x, y], 14), letsLinesThrough: true })) : []),
    ];
    const labels: PlacedLabel[] = [];

    requests.forEach((label, index) => {
        if (!label.isNamed) return;
        const crossesPin = (points: Point[]): boolean =>
            points.some(([x, y]) =>
                requests.some((other, i) => i !== index && !other.isMinor && Math.hypot(other.x - x, other.y - y) < 9),
            );
        for (const candidate of candidatesFor(label, room)) {
            const box = textBox(candidate.x, candidate.y, label.width);
            const isInRoom = box.left >= 2 && box.right <= width - 2 && box.top >= 2 && box.bottom <= height - 2;
            if (!isInRoom || taken.some((other) => other.of !== index && overlaps(box, other))) continue;

            const end = lineEnd(label, candidate);
            const way = candidate.line
                ? [0.3, 0.45, 0.6, 0.75, 0.95].map((t): Point => [
                      label.x + (end[0] - label.x) * t,
                      label.y + (end[1] - label.y) * t,
                  ])
                : [];
            if (crossesPin(way)) continue;
            const crossesBox = taken.some(
                (other) => !other.letsLinesThrough && way.some((point) => holds(other, point)),
            );
            if (candidate.line === 'clear' && crossesBox) continue;

            taken.push(...way.map((point) => boxAround(point, 1)), box);
            const angle = Math.atan2(end[1] - label.y, end[0] - label.x);
            const start: Point = [
                label.x + Math.cos(angle) * (pinRadius + 3),
                label.y + Math.sin(angle) * (pinRadius + 3),
            ];
            labels.push({
                index,
                x: candidate.x,
                y: candidate.y,
                ...(candidate.line && { line: { from: start, to: end } }),
            });
            break;
        }
    });
    return { labels, taken };
};

export type PlacedTripName = { x: number; y: number; box: Box };

/** The place for a trip's name beside its line, or null when every place is taken. Fills the place in `taken`. */
export const placeTripName = (line: Point[], width: number, roomWidth: number, taken: Box[]): PlacedTripName | null => {
    const xs = line.map(([x]) => x);
    const ys = line.map(([, y]) => y);
    const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const middle = (left + right - width) / 2;
    const places: Point[] = [
        [middle, top - 12],
        [left - 9 - width, (top + bottom) / 2],
        [middle, bottom + 14],
        [left - 9 - width, top - 10],
        [right + 9, top],
        [right + 9, (top + bottom) / 2],
    ];
    for (const [x, y] of places) {
        const box = textBox(x, y, width);
        if (box.left < 2 || box.right > roomWidth - 2 || taken.some((other) => overlaps(box, other))) continue;
        taken.push(box);
        return { x, y, box };
    }
    return null;
};

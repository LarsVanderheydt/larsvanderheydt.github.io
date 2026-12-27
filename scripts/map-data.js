// Writes the coastlines and borders the globe on /about/ draws, from Natural Earth's shapes in world-atlas.
// Run it with `pnpm map-data` after an update of world-atlas; the files are checked in, so a build never needs it.
import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { gzipSync } from 'node:zlib';
import { feature, mesh } from 'topojson-client';

const require = createRequire(import.meta.url);
const outDir = new URL('../src/ui/Globe/data/', import.meta.url);

const readAtlas = async (name) => JSON.parse(await readFile(require.resolve(`world-atlas/${name}.json`), 'utf8'));

const landPolygons = (atlas) => {
    const land = feature(atlas, atlas.objects.land);
    return (land.features ?? [land]).flatMap(({ geometry }) =>
        geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates,
    );
};

const borderLines = (atlas) => mesh(atlas, atlas.objects.countries, (a, b) => a !== b).coordinates;

const degreesPerRadian = 57.3;

// Roughly in degrees of latitude: a degree of longitude gets shorter towards the poles.
const distance = (a, b, latitude = a[1]) =>
    Math.hypot((a[0] - b[0]) * Math.cos(latitude / degreesPerRadian), a[1] - b[1]);

// Drops every point closer than the step to the last one kept.
const thin = (points, step, latitude) => {
    const kept = [];
    for (const point of points) {
        const last = kept.at(-1);
        if (!last || distance(point, last, latitude ?? point[1]) >= step(point)) kept.push(point);
    }
    return kept;
};

// [x, y, dx, dy, dx, dy, …] in whole steps of 1/scale degree, which packs far smaller than decimals.
const encode = (points, scale) => {
    let x = 0;
    let y = 0;
    return points.flatMap(([longitude, latitude]) => {
        const nextX = Math.round(longitude * scale);
        const nextY = Math.round(latitude * scale);
        const step = [nextX - x, nextY - y];
        x = nextX;
        y = nextY;
        return step;
    });
};

const isInside =
    ([west, south, east, north]) =>
    ([x, y]) =>
        x >= west && x <= east && y >= south && y <= north;

const clip = (ring, [west, south, east, north]) => {
    const edges = [
        [0, west, 1],
        [0, east, -1],
        [1, south, 1],
        [1, north, -1],
    ];
    return edges.reduce((points, [axis, limit, sign]) => {
        const isKept = (point) => sign * (point[axis] - limit) >= 0;
        return points.flatMap((a, i) => {
            const b = points[(i + 1) % points.length];
            const kept = isKept(a) ? [a] : [];
            if (isKept(a) === isKept(b)) return kept;
            const t = (limit - a[axis]) / (b[axis] - a[axis]);
            return [...kept, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]];
        });
    }, ring);
};

// Follows a ring past 180 degrees instead of jumping back across the map, or a clip would cut it in half.
const unwrap = (ring) => {
    let shift = 0;
    const points = ring.map((point, i) => {
        const jump = i === 0 ? 0 : point[0] - ring[i - 1][0];
        if (jump > 180) shift -= 360;
        if (jump < -180) shift += 360;
        return [point[0] + shift, point[1]];
    });
    const turns = Math.round(points.reduce((sum, [x]) => sum + x, 0) / points.length / 360) * 360;
    return points.map(([x, y]) => [x - turns, y]);
};

// Where the places are.
const isDetailed = ([x, y]) => (x > -26 && x < 46 && y > 33 && y < 73) || (x > -100 && x < -62 && y > 16 && y < 46);

const worldStep = (point) => (isDetailed(point) ? 0.1 : 0.9);

const widest = (ring) => {
    const xs = ring.map(([x]) => x);
    const ys = ring.map(([, y]) => y);
    return Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
};

const closed = (ring) => (distance(ring[0], ring.at(-1)) === 0 ? ring : [...ring, ring[0]]);

// The whole world, coarse: finer where the places are, and without the small islands elsewhere.
const world = (land, countries) => {
    const scale = 100;
    return {
        scale,
        land: landPolygons(land)
            .map(([outer]) => thin(outer, worldStep))
            .filter((ring) => ring.length >= 4)
            .map(closed)
            .filter((ring) => widest(ring) > (ring.some(isDetailed) ? 0.15 : 1.5))
            .map((ring) => encode(ring, scale)),
        borders: borderLines(countries)
            .filter((line) => line.some(isDetailed))
            .map((line) => {
                const kept = thin(line, worldStep);
                return kept.at(-1) === line.at(-1) ? kept : [...kept, line.at(-1)];
            })
            .filter((line) => line.length > 1)
            .map((line) => encode(line, scale)),
    };
};

const detailScale = 500;

const bordersIn = (lines, box, step) => {
    const isIn = isInside(box);
    return lines
        .flatMap((line) => {
            const runs = [[]];
            for (const point of line) {
                if (isIn(point)) runs.at(-1).push(point);
                else runs.push([]);
            }
            return runs.filter((run) => run.length > 1);
        })
        .map((run) => encode([...thin(run.slice(0, -1), () => step), run.at(-1)], detailScale));
};

const countryIn = (countries, name, [west, south, east, north], step) => {
    const { geometry } = feature(countries, countries.objects.countries).features.find(
        (country) => country.properties.name === name,
    );
    const isWhollyIn = (ring) => ring.every(([x, y]) => x > west && x < east && y > south && y < north);
    return (geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates)
        .map(([outer]) => outer)
        .filter(isWhollyIn)
        .map((ring) => thin(ring, () => step, (south + north) / 2))
        .filter((ring) => ring.length >= 4)
        .map((ring) => encode([...ring, ring[0]], detailScale));
};

// A finer piece of the map, drawn over the coarse one once the map is zoomed in past `from`.
const piece = (atlas, { box, step, from, country }) => ({
    box,
    from,
    land: landPolygons(atlas.land)
        .flat()
        .map((ring) => clip(unwrap(ring).slice(0, -1), box))
        .filter((ring) => ring.length >= 3)
        .map((ring) => thin(ring, () => step))
        .filter((ring) => ring.length >= 4)
        .map((ring) => encode([...ring, ring[0]], detailScale)),
    borders: bordersIn(borderLines(atlas.countries), box, step),
    ...(country && { country: countryIn(atlas.countries, country, box, step) }),
});

const inKb = (bytes) => `${(bytes / 1000).toFixed(1)} kB`;

const write = async (name, data) => {
    const json = `${JSON.stringify(data)}\n`;
    await writeFile(new URL(`${name}.json`, outDir), json);
    console.log(`${name}.json: ${inKb(Buffer.byteLength(json))}, ${inKb(gzipSync(json).length)} gzip`);
};

const coarse = { land: await readAtlas('land-50m'), countries: await readAtlas('countries-50m') };
const fine = { land: await readAtlas('land-10m'), countries: await readAtlas('countries-10m') };

await write('world', world(coarse.land, coarse.countries));
await write('norway', {
    scale: detailScale,
    pieces: [
        piece(fine, { box: [3.5, 55.6, 32, 71.6], step: 0.035, from: 5, country: 'Norway' }),
        // The two trips, fine enough for the fjords.
        piece(fine, { box: [3.8, 59.2, 9, 62.2], step: 0.006, from: 12 }),
        piece(fine, { box: [15, 68.3, 21.6, 70.6], step: 0.006, from: 12 }),
    ],
});
await write('belgium', {
    scale: detailScale,
    pieces: [piece(fine, { box: [1.6, 48.7, 7.3, 52.3], step: 0.008, from: 12, country: 'Belgium' })],
});

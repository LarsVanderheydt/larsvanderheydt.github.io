import { geoContains } from 'd3-geo';
import { describe, expect, it } from 'vitest';

import { places, trips } from '../../content/places';
import type { Coordinates } from '../../content/places';
import belgium from './data/belgium.json';
import norway from './data/norway.json';
import world from './data/world.json';
import { decodeDetail, decodeWorld } from './decode';

const kmPerDegree = 111.2;

const kmBetween = (point: Coordinates, [a, b]: [Coordinates, Coordinates]): number => {
    const squeeze = Math.cos((point[1] * Math.PI) / 180);
    const flat = ([x, y]: Coordinates): Coordinates => [
        (x - point[0]) * squeeze * kmPerDegree,
        (y - point[1]) * kmPerDegree,
    ];
    const [[ax, ay], [bx, by]] = [flat(a), flat(b)];
    const [dx, dy] = [bx - ax, by - ay];
    const t = Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(ax + dx * t, ay + dy * t);
};

const kmToCoast = (point: Coordinates, rings: Coordinates[][]): number =>
    Math.min(...rings.flatMap((ring) => ring.slice(1).map((end, i) => kmBetween(point, [ring[i], end]))));

const stopAt = (id: string): Coordinates =>
    trips.flatMap(({ stops }) => stops).find((stop) => stop.id === id)?.at ?? [0, 0];

describe('decodeWorld', () => {
    const { land, borders } = decodeWorld(world);

    it('gives closed coastlines on earth', () => {
        const rings = land.coordinates.flat();
        expect(rings).toHaveLength(209);
        expect(rings.filter((ring) => String(ring[0]) !== String(ring.at(-1)))).toEqual([]);
        expect(rings.flat().filter(([x, y]) => Math.abs(x) > 180.01 || Math.abs(y) > 90)).toEqual([]);
        expect(borders.coordinates).toHaveLength(68);
    });

    it('puts Prague on land and the middle of the North Sea in the water', () => {
        expect(geoContains(land, [14.42, 50.09])).toBe(true);
        expect(geoContains(land, [3, 56.5])).toBe(false);
    });
});

describe('decodeDetail', () => {
    it.each([
        ['Norway', decodeDetail(norway)[0], 'norway', 'belgium'],
        ['Belgium', decodeDetail(belgium)[0], 'belgium', 'norway'],
    ] as const)('holds the outline of %s around its own places only', (_, { country }, region, other) => {
        if (!country) throw new Error('This file has no country.');
        const kmTo = (id: string): number =>
            kmToCoast(places.find((place) => place.id === id)?.at ?? [0, 0], country.coordinates.flat());
        // A place on the coast may lie a little off the simplified outline.
        const isIn = ({ id, at }: { id: string; at: Coordinates }): boolean => geoContains(country, at) || kmTo(id) < 3;
        expect(places.filter((place) => place.region === region && !isIn(place))).toEqual([]);
        expect(places.filter((place) => place.region === other && isIn(place))).toEqual([]);
    });

    // Natural Earth draws no more of the Nærøyfjord, so the pin lies at the end of the valley behind it.
    it('keeps the fjord to Gudvangen as far in as the source has it, 6.8 km short of the pin', () => {
        const [coarse, roadTrip] = decodeDetail(norway);
        expect(kmToCoast(stopAt('gudvangen'), roadTrip.land.coordinates.flat())).toBeCloseTo(6.81, 1);
        expect(kmToCoast(stopAt('balestrand'), roadTrip.land.coordinates.flat())).toBeLessThan(0.5);
        expect(kmToCoast(stopAt('balestrand'), coarse.land.coordinates.flat())).toBeGreaterThan(1.5);
    });
});

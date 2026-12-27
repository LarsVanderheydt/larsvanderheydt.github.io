import { describe, expect, it } from 'vitest';

import { trips } from '../../content/places';
import type { Coordinates } from '../../content/places';
import { dashesOf, drivenAt, legSteps, pointOnRoute, routeOf } from './route';

const [west, senja] = trips;

const onScreen = ([x, y]: Coordinates): [number, number] => [x * 100, y * -100];

const nearStop = (point: Coordinates, stop: Coordinates): boolean =>
    Math.hypot(point[0] - stop[0], point[1] - stop[1]) < 1e-6;

describe('routeOf', () => {
    it('runs through every stop, and closes a loop at the first', () => {
        const { legs } = routeOf(west);
        expect(legs).toHaveLength(6);
        west.stops.forEach(({ at }, i) => {
            expect(nearStop(legs[i][0], at)).toBe(true);
            expect(nearStop(legs[(i + 5) % 6][legSteps], at)).toBe(true);
        });
    });

    it('ends a trip that is no loop at its last stop', () => {
        const { legs } = routeOf(senja);
        expect(legs).toHaveLength(1);
        expect(nearStop(legs[0][0], senja.stops[0].at)).toBe(true);
        expect(nearStop(legs[0][legSteps], senja.stops[1].at)).toBe(true);
    });

    it('goes through the stops in between without closing when three stops are no loop', () => {
        const { legs } = routeOf({ ...west, loop: undefined, stops: [west.stops[0], west.stops[1], west.stops[2]] });
        expect(legs).toHaveLength(2);
        expect(nearStop(legs[1][0], west.stops[1].at)).toBe(true);
        expect(nearStop(legs[1][legSteps], west.stops[2].at)).toBe(true);
    });

    it('spaces the points of a leg evenly, so the car keeps its speed', () => {
        const [leg] = routeOf(senja).legs;
        const squeeze = Math.cos((senja.camera.at[1] * Math.PI) / 180);
        const gaps = leg.slice(1).map((point, i) => Math.hypot((point[0] - leg[i][0]) * squeeze, point[1] - leg[i][1]));
        expect(Math.max(...gaps) / Math.min(...gaps)).toBeLessThan(1.05);
    });
});

describe('the place on the route', () => {
    const route = routeOf(west);

    it('is halfway the second leg at 1.5', () => {
        expect(pointOnRoute(route, 1.5)).toEqual({ leg: 1, index: 24, rest: 0 });
        expect(drivenAt(route, 1.5)).toBeCloseTo((route.driven[1] + route.driven[2]) / 2);
    });

    it('is the very end after the last leg', () => {
        expect(pointOnRoute(route, 6)).toEqual({ leg: 5, index: legSteps - 1, rest: 1 });
        expect(drivenAt(route, 6)).toBeCloseTo(route.driven[6]);
    });
});

describe('dashesOf', () => {
    const route = routeOf(west);
    const size = { radius: 27000, spacing: 17 };

    it('gives the same line every time, so it does not shiver while the car drives', () => {
        expect(dashesOf(route, onScreen, size)).toEqual(dashesOf(route, onScreen, size));
    });

    it('is uneven in length and thickness, like drawn by hand', () => {
        const dashes = dashesOf(route, onScreen, size);
        const widths = dashes.map(({ width }) => width);
        expect(dashes.length).toBeGreaterThan(50);
        expect(Math.min(...widths)).toBeGreaterThan(0.8);
        expect(Math.max(...widths)).toBeLessThan(1.2);
        expect(new Set(widths).size).toBe(dashes.length);
    });

    it('follows the route from start to end without two dashes touching', () => {
        const dashes = dashesOf(route, onScreen, size);
        const total = route.driven[6];
        expect(dashes.every(({ at }, i) => i === 0 || at > dashes[i - 1].at)).toBe(true);
        expect(dashes[0].at).toBeLessThan(total * 0.02);
        expect(dashes.at(-1)?.at).toBeGreaterThan(total * 0.98);
        const gaps = dashes
            .slice(1)
            .map(({ start }, i) => Math.hypot(start[0] - dashes[i].end[0], start[1] - dashes[i].end[1]));
        expect(Math.min(...gaps)).toBeGreaterThan(0.5);
    });
});

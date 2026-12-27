import type { Coordinates, Trip } from '../../content/places';
import type { Point } from './labels';

export type Route = {
    // One leg per pair of stops, each as evenly spaced points, so the car keeps its speed.
    legs: Coordinates[][];
    // The distance driven at the start of each leg, and at the end of the last.
    driven: number[];
};

export type Dash = {
    // How far along the route it lies, to tell the driven part from the rest.
    at: number;
    // A factor around 1.
    width: number;
    start: Point;
    middle: Point;
    end: Point;
};

export const legSteps = 48;

const degreesPerRadian = 57.3;
const radiansPerDegree = 0.01745;

const between = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

const length = (a: Point, b: Point): number => Math.hypot(b[0] - a[0], b[1] - a[1]);

const legPoints = (pointAt: (t: number) => Point): Point[] =>
    Array.from({ length: legSteps + 1 }, (_, i) => pointAt(i / legSteps));

// One curve from the first stop to the second.
const bentLeg = (a: Point, b: Point, bend: number): Point[] => {
    const middle: Point = [(a[0] + b[0]) / 2 - (b[1] - a[1]) * bend * 2, (a[1] + b[1]) / 2 + (b[0] - a[0]) * bend * 2];
    return legPoints((t) => between(between(a, middle, t), between(middle, b, t), t));
};

const mix = (p: Point, q: Point, from: number, to: number, t: number): Point => between(p, q, (t - from) / (to - from));

// The leg from b to c of a centripetal Catmull-Rom curve: smooth through every stop, and it never loops.
const smoothLeg = ([a, b, c, d]: [Point, Point, Point, Point]): Point[] => {
    const tb = Math.sqrt(length(a, b));
    const tc = tb + Math.sqrt(length(b, c));
    const td = tc + Math.sqrt(length(c, d));
    return legPoints((u) => {
        const t = tb + (tc - tb) * u;
        const ab = mix(a, b, 0, tb, t);
        const bc = mix(b, c, tb, tc, t);
        const cd = mix(c, d, tc, td, t);
        return mix(mix(ab, bc, 0, tc, t), mix(bc, cd, tb, td, t), tb, tc, t);
    });
};

const mirrored = (point: Point, around: Point): Point => [2 * around[0] - point[0], 2 * around[1] - point[1]];

const smoothLegs = (stops: Point[], isLoop: boolean): Point[][] => {
    const count = stops.length;
    const stopAt = (i: number): Point => {
        if (isLoop) return stops[(i + count) % count];
        if (i < 0) return mirrored(stops[1], stops[0]);
        return stops[i] ?? mirrored(stops[count - 2], stops[count - 1]);
    };
    return Array.from({ length: isLoop ? count : count - 1 }, (_, i) =>
        smoothLeg([stopAt(i - 1), stopAt(i), stopAt(i + 1), stopAt(i + 2)]),
    );
};

// Swings to both sides of the leg, flat at the stops so there is no kink.
const swayed = (leg: Point[], sway: number, index: number): Point[] => {
    const [a, b] = [leg[0], leg[legSteps]];
    const total = length(a, b);
    const reach = sway * total * (index % 2 === 0 ? 1 : -1);
    const swings = total > 0.55 ? 1.5 : 1;
    return leg.map(([x, y], i) => {
        const t = i / legSteps;
        const off = Math.sin(Math.PI * t) ** 2 * Math.sin(2 * Math.PI * swings * t) * reach;
        return [x - ((b[1] - a[1]) / total) * off, y + ((b[0] - a[0]) / total) * off];
    });
};

const lengthsAlong = (points: Point[]): number[] =>
    points.reduce<number[]>((sums, point, i) => (i ? [...sums, sums[i - 1] + length(points[i - 1], point)] : [0]), []);

const evenlySpaced = (leg: Point[]): Point[] => {
    const along = lengthsAlong(leg);
    return legPoints((t) => {
        const wanted = along[legSteps] * t;
        const next = Math.max(
            1,
            along.findIndex((distance, i) => distance >= wanted || i === legSteps),
        );
        return between(leg[next - 1], leg[next], (wanted - along[next - 1]) / (along[next] - along[next - 1] || 1));
    });
};

/** A made-up line through the stops, not the roads. */
export const routeOf = ({ stops, loop, bend = 0, sway, camera }: Trip): Route => {
    // Worked out on a flat map, where a degree is as long to the east as to the north.
    const squeeze = Math.cos(camera.at[1] / degreesPerRadian);
    const points = stops.map(({ at }): Point => [at[0] * squeeze, at[1]]);
    const isBent = !loop && points.length === 2;
    const flat = (isBent ? [bentLeg(points[0], points[1], bend)] : smoothLegs(points, Boolean(loop)))
        .map((leg, i) => swayed(leg, sway, i))
        .map(evenlySpaced);
    return {
        legs: flat.map((leg) => leg.map(([x, y]): Coordinates => [x / squeeze, y])),
        driven: flat.reduce((sums, leg) => [...sums, sums[sums.length - 1] + lengthsAlong(leg)[legSteps]], [0]),
    };
};

/** The place on the route after `position` legs: 1.5 is halfway the second. */
export const pointOnRoute = ({ legs }: Route, position: number): { leg: number; index: number; rest: number } => {
    const leg = Math.min(legs.length - 1, Math.floor(position));
    const step = (position - leg) * legSteps;
    const index = Math.min(legSteps - 1, Math.floor(step));
    return { leg, index, rest: step - index };
};

export const drivenAt = ({ legs, driven }: Route, position: number): number => {
    const leg = Math.min(legs.length - 1, Math.floor(position));
    return driven[leg] + (driven[leg + 1] - driven[leg]) * (position - leg);
};

// Between -1 and 1, and always the same for the same number: the line may not shiver when it is drawn again.
const uneven = (seed: number): number => {
    const value = Math.sin(seed * 127.1 + 11.7) * 43758.5453;
    return (value - Math.floor(value)) * 2 - 1;
};

/** Dashes about `spacing` pixels apart that look drawn by hand, on a globe with that radius in pixels. */
export const dashesOf = (
    route: Route,
    project: (at: Coordinates) => Point,
    { radius, spacing }: { radius: number; spacing: number },
): Dash[] => {
    const { legs, driven } = route;
    const total = driven[legs.length];
    const count = Math.round((total * radius * radiansPerDegree) / spacing);
    const pointAt = (distance: number): Point => {
        const wanted = Math.max(0, Math.min(total - 1e-9, distance));
        const leg = driven.findLastIndex((start, i) => i < legs.length && start <= wanted);
        const { index, rest } = pointOnRoute(route, leg + (wanted - driven[leg]) / (driven[leg + 1] - driven[leg]));
        const at = between(legs[leg][index], legs[leg][index + 1], rest);
        return project(at);
    };
    return Array.from({ length: count }, (_, i): Dash => {
        const at = ((i + 0.5 + uneven(i) * 0.1) / count) * total;
        const half = ((0.235 + 0.055 * uneven(i + 500)) / count) * total;
        const [start, middle, end] = [pointAt(at - half), pointAt(at), pointAt(at + half)];
        const size = length(start, end) || 1;
        const beside = (point: Point, seed: number): Point => {
            const off = uneven(i + seed) * spacing * 0.075;
            return [point[0] - ((end[1] - start[1]) / size) * off, point[1] + ((end[0] - start[0]) / size) * off];
        };
        return {
            at,
            width: 1 + 0.16 * uneven(i + 2100),
            start: beside(start, 900),
            middle: beside(middle, 1700),
            end: beside(end, 1300),
        };
    });
};

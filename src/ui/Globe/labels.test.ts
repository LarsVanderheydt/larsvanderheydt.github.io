import { describe, expect, it } from 'vitest';

import { placeLabels, placeTripName } from './labels';
import type { LabelRequest, LabelRoom } from './labels';

const room: LabelRoom = { width: 400, height: 400, pinRadius: 4.5, lines: [], hasCar: false };

const pin = (x: number, y: number, more: Partial<LabelRequest> = {}): LabelRequest => ({
    x,
    y,
    width: 60,
    isNamed: true,
    isMinor: false,
    canStandOff: true,
    ...more,
});

const overlap = (a: { x: number; y: number }, b: { x: number; y: number }): boolean =>
    Math.abs(a.x - b.x) < 60 && Math.abs(a.y - b.y) < 13;

describe('placeLabels', () => {
    it('puts a name to the right of its pin when there is room', () => {
        expect(placeLabels([pin(100, 100)], room).labels).toEqual([{ index: 0, x: 111.5, y: 100 }]);
    });

    it('puts it to the left at the right edge', () => {
        const [label] = placeLabels([pin(380, 100)], room).labels;
        expect(label.x + 60).toBeLessThan(380);
    });

    it('names a cluster without overlap, with a thin line for the names further away', () => {
        const cluster = [pin(200, 200), pin(212, 204), pin(206, 214), pin(194, 210), pin(201, 188), pin(215, 192)];
        const { labels } = placeLabels(cluster, room);
        expect(labels).toHaveLength(cluster.length);
        expect(labels.some((a, i) => labels.some((b, j) => j > i && overlap(a, b)))).toBe(false);
        expect(labels.some(({ line }) => line)).toBe(true);
    });

    it('gives the first name the best place and leaves out a name without any', () => {
        const names = [pin(200, 200, { canStandOff: false }), pin(200, 200, { canStandOff: false, width: 398 })];
        expect(placeLabels(names, room).labels.map(({ index }) => index)).toEqual([0]);
    });

    it('leaves small dots and quiet pins without a name', () => {
        const quiet = [pin(50, 50, { isNamed: false }), pin(300, 300)];
        expect(placeLabels(quiet, room).labels.map(({ index }) => index)).toEqual([1]);
    });

    it('keeps names off the route', () => {
        const lines = Array.from({ length: 40 }, (_, i): [number, number] => [105 + i * 2, 100]);
        const [label] = placeLabels([pin(100, 100)], { ...room, lines }).labels;
        expect(label.x + 60).toBeLessThan(100);
    });

    it('leaves room for the car at every stop', () => {
        const [label] = placeLabels([pin(100, 100)], { ...room, hasCar: true }).labels;
        expect(label.x).toBeGreaterThan(114);
    });
});

describe('placeTripName', () => {
    const line: [number, number][] = [
        [100, 100],
        [140, 130],
    ];

    it('stands above the line first', () => {
        expect(placeTripName(line, 60, 400, [])).toMatchObject({ x: 90, y: 88 });
    });

    it('moves on when that place is taken, and gives up when all are', () => {
        const above = { left: 80, right: 160, top: 70, bottom: 95 };
        expect(placeTripName(line, 60, 400, [above])).toMatchObject({ x: 31, y: 115 });
        expect(placeTripName(line, 60, 400, [{ left: 0, right: 400, top: 0, bottom: 400 }])).toBeNull();
    });
});

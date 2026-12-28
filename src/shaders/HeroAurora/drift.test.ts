import { describe, expect, it } from 'vitest';

import { restAfter, speedAt } from './drift';

describe('speedAt', () => {
    it('drifts at first and rests within five seconds', () => {
        expect(speedAt(0)).toBe(1.5);
        expect(restAfter).toBeLessThan(5000);
        expect(speedAt(restAfter)).toBe(0);
        expect(speedAt(60_000)).toBe(0);
    });

    it('slows down to its rest, so it does not stop abruptly', () => {
        expect(speedAt(restAfter - 1250)).toBe(0.75);
        expect(speedAt(restAfter - 17)).toBeLessThan(0.001);
    });
});

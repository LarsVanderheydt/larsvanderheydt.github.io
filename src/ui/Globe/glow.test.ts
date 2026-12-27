import { describe, expect, it } from 'vitest';

import { glowAt, restAfter } from './glow';

describe('glowAt', () => {
    it('rests within five seconds, on the frame it also shows with reduced motion', () => {
        expect(restAfter).toBeLessThan(5000);
        expect(glowAt(restAfter)).toEqual({ time: 2, age: 1, flare: 0 });
        expect(glowAt(60_000)).toEqual(glowAt(restAfter));
    });

    it('slows down to its rest, so it does not jump when it stops', () => {
        const lastFrame = glowAt(restAfter - 17);
        expect(2 - lastFrame.time).toBeLessThan(1e-5);
        expect(lastFrame.flare).toBeLessThan(1e-5);
        expect(glowAt(1000).time - glowAt(0).time).toBeGreaterThan(1);
    });

    it('comes up from nothing and is brightest in the first half second', () => {
        expect(glowAt(0).flare).toBe(0);
        expect(glowAt(250).flare).toBeGreaterThan(0.8);
        expect(glowAt(2000).flare).toBeLessThan(0.2);
    });
});

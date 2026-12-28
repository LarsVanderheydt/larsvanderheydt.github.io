// Motion that starts by itself may last five seconds at most, or it needs a pause button (WCAG 2.2.2).
export const restAfter = 4500;

const fullSpeed = 1.5;
const slowDown = 2500;

/** How fast the aurora drifts, so many milliseconds after it came on. It slows down to its rest, so it does not stop abruptly. */
export const speedAt = (elapsed: number): number => {
    const left = Math.max(0, Math.min(1, (restAfter - elapsed) / slowDown));
    return fullSpeed * left * left * (3 - 2 * left);
};

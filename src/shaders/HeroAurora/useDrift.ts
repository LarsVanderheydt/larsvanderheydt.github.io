import { useEffect, useState } from 'react';

import { restAfter, speedAt } from './drift';

/** The aurora's speed: it drifts for a moment after the page opens, then rests for good. */
export const useDrift = (): number => {
    const [speed, setSpeed] = useState(() => speedAt(0));

    useEffect(() => {
        const started = performance.now();
        let frame = requestAnimationFrame(function slow(now) {
            setSpeed(speedAt(now - started));
            if (now - started < restAfter) frame = requestAnimationFrame(slow);
        });
        return () => cancelAnimationFrame(frame);
    }, []);

    return speed;
};

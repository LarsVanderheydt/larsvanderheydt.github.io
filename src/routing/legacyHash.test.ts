import { describe, expect, it } from 'vitest';

import { legacyHashTarget } from './legacyHash';

const at = (url: string): string | null => legacyHashTarget(new URL(url, 'https://example.com'));

describe('legacyHashTarget', () => {
    it.each(['experience', 'work', 'strengths', 'skills', 'ai', 'personal'])('forwards /#%s to the CV', (id) => {
        expect(at(`/#${id}`)).toBe(`/cv/#${id}`);
    });

    it('keeps ?lang= and forwards from /index.html too', () => {
        expect(at('/?lang=nl#skills')).toBe('/cv/?lang=nl#skills');
        expect(at('/index.html#work')).toBe('/cv/#work');
    });

    it.each(['/', '/?lang=nl', '/#projects', '/#contact', '/#main', '/#other', '/cv/#skills', '/about/#work'])(
        'leaves %s alone',
        (url) => {
            expect(at(url)).toBeNull();
        },
    );
});

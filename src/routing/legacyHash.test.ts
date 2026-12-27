import { describe, expect, it } from 'vitest';

import { legacyHashTarget } from './legacyHash';

const at = (url: string): string | null => legacyHashTarget(new URL(url, 'https://example.com'));

describe('legacyHashTarget', () => {
    it.each(['experience', 'work', 'strengths', 'skills'])('forwards /#%s to the CV', (id) => {
        expect(at(`/#${id}`)).toBe(`/cv/#${id}`);
    });

    it.each(['/', '/cv/'])('forwards sections that are gone from %s to where their content is', (page) => {
        expect(at(`${page}#ai`)).toBe('/cv/#skills');
        expect(at(`${page}#personal`)).toBe('/about/');
        expect(at(`${page}#about`)).toBe('/about/');
        expect(at(`${page}#project-ds-pulse`)).toBe('/projects/ds-pulse/');
    });

    it('keeps ?lang= and forwards from /index.html too', () => {
        expect(at('/?lang=nl#skills')).toBe('/cv/?lang=nl#skills');
        expect(at('/cv/?lang=nl#ai')).toBe('/cv/?lang=nl#skills');
        expect(at('/?lang=nl#personal')).toBe('/about/?lang=nl');
        expect(at('/index.html#work')).toBe('/cv/#work');
    });

    it.each([
        '/',
        '/?lang=nl',
        '/#projects',
        '/#do-dont',
        '/#contact',
        '/#agents',
        '/#main',
        '/#other',
        '/cv/#skills',
        '/cv/#projects',
        '/cv/#contact',
        '/about/#about',
        '/tripletex/#work',
    ])('leaves %s alone', (url) => {
        expect(at(url)).toBeNull();
    });
});

import { describe, expect, it } from 'vitest';

import { pageFromPath, pagePaths } from './page';

describe('pageFromPath', () => {
    it.each([
        ['/', 'cv'],
        ['/index.html', 'cv'],
        ['/tripletex/', 'company'],
        ['/tripletex', 'company'],
        ['/tripletex/index.html', 'company'],
        ['/favicon.svg', null],
    ])('maps %s to %s', (path, page) => {
        expect(pageFromPath(path)).toBe(page);
    });

    it('round-trips every page path', () => {
        expect(Object.entries(pagePaths).map(([page, path]) => [page, pageFromPath(path)])).toEqual([
            ['cv', 'cv'],
            ['company', 'company'],
        ]);
    });
});

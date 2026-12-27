import { describe, expect, it } from 'vitest';

import { pageFromPath, pagePaths, projectOf } from './page';

describe('pageFromPath', () => {
    it.each([
        ['/', 'home'],
        ['/index.html', 'home'],
        ['/about/', 'about'],
        ['/about', 'about'],
        ['/about/index.html', 'about'],
        ['/cv/', 'cv'],
        ['/cv', 'cv'],
        ['/cv/index.html', 'cv'],
        ['/cv.md', null],
        ['/llms.txt', null],
        ['/tripletex/', 'company'],
        ['/tripletex', 'company'],
        ['/tripletex/index.html', 'company'],
        ['/projects/lsvt-ui/', 'project:lsvt-ui'],
        ['/projects/ds-pulse', 'project:ds-pulse'],
        ['/projects/text-pulse/index.html', 'project:text-pulse'],
        ['/projects/agent-review-pipeline/', 'project:agent-review-pipeline'],
        ['/projects/', null],
        ['/projects/other/', null],
        ['/favicon.svg', null],
    ])('maps %s to %s', (path, page) => {
        expect(pageFromPath(path)).toBe(page);
    });

    it('round-trips every page path', () => {
        expect(Object.entries(pagePaths).map(([page, path]) => [page, pageFromPath(path)])).toEqual([
            ['home', 'home'],
            ['about', 'about'],
            ['cv', 'cv'],
            ['company', 'company'],
            ['project:lsvt-ui', 'project:lsvt-ui'],
            ['project:ds-pulse', 'project:ds-pulse'],
            ['project:text-pulse', 'project:text-pulse'],
            ['project:agent-review-pipeline', 'project:agent-review-pipeline'],
        ]);
    });
});

describe('projectOf', () => {
    it('names the project of a project page only', () => {
        expect(projectOf('project:ds-pulse')).toBe('ds-pulse');
        expect(projectOf('company')).toBeNull();
        expect(projectOf('cv')).toBeNull();
    });
});

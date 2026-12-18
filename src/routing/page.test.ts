import { describe, expect, it } from 'vitest';

import { pageFromPath, pagePaths, projectOf } from './page';

describe('pageFromPath', () => {
    it.each([
        ['/', 'cv'],
        ['/index.html', 'cv'],
        ['/tripletex/', 'company'],
        ['/tripletex', 'company'],
        ['/tripletex/index.html', 'company'],
        ['/projects/crew-ui/', 'project:crew-ui'],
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
            ['cv', 'cv'],
            ['company', 'company'],
            ['project:crew-ui', 'project:crew-ui'],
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

import { describe, expect, it } from 'vitest';

import { pageFromPath, pagePaths } from '../routing/page';
import type { Page } from '../routing/page';
import { cvs } from './cv';
import { pageMeta } from './pageMeta';

const site = 'https://larsvanderheydt.github.io';

// Every HTML entry by its path on the site; /projects/crew-ui/ lives in public/ and only redirects.
const entries: Record<string, string> = import.meta.glob(
    ['/index.html', '/about/index.html', '/cv/index.html', '/tripletex/index.html', '/projects/*/index.html'],
    { query: '?raw', import: 'default', eager: true },
);

const pages = Object.entries(entries).map(([file, html]) => ({
    page: pageFromPath(file) as Page,
    html: html.replaceAll(/\s+/g, ' '),
}));

const mainPages = pages.filter(({ page }) => ['home', 'about', 'cv'].includes(page));

const contentOf = (html: string, name: string): string | undefined =>
    html.match(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`))?.[1];

const jsonLdOf = (html: string): unknown =>
    JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1] ?? 'null');

describe('the HTML entries', () => {
    it('cover every page', () => {
        expect(pages.map(({ page }) => page).toSorted()).toEqual(Object.keys(pagePaths).toSorted());
    });

    it.each(pages)('give $page its own title, address and languages', ({ page, html }) => {
        const url = site + pagePaths[page];
        const { title } = pageMeta(cvs.en, page);
        expect(html.match(/<title>(.*?)<\/title>/)?.[1]).toBe(title);
        expect(contentOf(html, 'og:title')).toBe(title);
        expect(contentOf(html, 'og:url')).toBe(url);
        expect(contentOf(html, 'og:description')).toBe(contentOf(html, 'description'));
        expect(html).toContain(`<link rel="canonical" href="${url}" />`);
        expect(html).toContain(`<link rel="alternate" hreflang="en" href="${url}?lang=en" />`);
        expect(html).toContain(`<link rel="alternate" hreflang="nl" href="${url}?lang=nl" />`);
        expect(html).toContain(`<link rel="alternate" hreflang="x-default" href="${url}" />`);
        expect(html).not.toMatch(/frontend engineer/i);
    });

    it.each(mainPages)('describe $page and its author as the content does', ({ page, html }) => {
        expect(contentOf(html, 'description')).toBe(pageMeta(cvs.en, page).description);
        expect(jsonLdOf(html)).toMatchObject({
            '@type': 'Person',
            name: cvs.en.name,
            jobTitle: 'Software Engineer',
            url: `${site}/`,
            sameAs: cvs.en.links.map((link) => link.href),
        });
    });
});

describe.each(Object.entries(cvs))('pageMeta (%s)', (_, cv) => {
    it('gives every page a title and a description of its own', () => {
        const metas = (Object.keys(pagePaths) as Page[]).map((page) => pageMeta(cv, page));
        expect(new Set(metas.map((m) => m.title)).size).toBe(metas.length);
        expect(new Set(metas.map((m) => m.description)).size).toBe(metas.length);
        expect(metas.every((m) => m.title.includes(cv.name) && m.description !== '')).toBe(true);
    });
});

import { describe, expect, it } from 'vitest';

import { cvs } from './cv';
import { withNoScript } from './noScript';

const entries: Record<string, string> = import.meta.glob(
    ['/index.html', '/about/index.html', '/cv/index.html', '/tripletex/index.html', '/projects/*/index.html'],
    { query: '?raw', import: 'default', eager: true },
);

const cv = cvs.en;

describe('withNoScript', () => {
    it.each(Object.entries(entries))('gives %s the name, email and every CV file', (_, html) => {
        const noScript = withNoScript(html, cv).match(/<noscript>(.*)<\/noscript>/s)?.[1] ?? '';
        expect(noScript).toContain(`<h1>${cv.name}</h1>`);
        expect([...noScript.matchAll(/href="([^"]*)"/g)].map(([, href]) => href)).toEqual([
            '/lars-vanderheydt-cv.pdf',
            '/lars-vanderheydt-cv-nl.pdf',
            '/cv.md',
            `mailto:${cv.email}`,
        ]);
    });

    it('leaves the pages of Storybook and Vitest as they are', () => {
        const html = '<div id="storybook-root"></div>';
        expect(withNoScript(html, cv)).toBe(html);
    });
});

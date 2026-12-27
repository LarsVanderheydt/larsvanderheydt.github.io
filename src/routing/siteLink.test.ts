import { describe, expect, it } from 'vitest';

import { isOtherSite, siteUrl } from './siteLink';

describe('isOtherSite', () => {
    it.each([
        'https://github.com/LarsVanderheydt',
        'http://example.com/cv/',
        '//example.com/cv/',
        'https://larsvanderheydt.github.io.example.com/',
        `${siteUrl}storybook/`,
        `${siteUrl}storybook`,
        '/storybook/?path=/docs/button',
    ])('is true for %s', (href) => {
        expect(isOtherSite(href)).toBe(true);
    });

    it.each([
        '/',
        '/cv/',
        siteUrl,
        `${siteUrl}tripletex/`,
        '/projects/lsvt-ui/',
        '/storybook-notes/',
        '/llms.txt',
        '/cv.md',
        '/lars-vanderheydt-cv.pdf',
        '#projects',
        '/cv/?lang=nl#skills',
        'mailto:someone@example.com',
    ])('is false for %s', (href) => {
        expect(isOtherSite(href)).toBe(false);
    });
});

import { describe, expect, it } from 'vitest';

import { cvs } from '../src/content/cv';
import { escapeHtml, renderCvHtml } from './template';

const fonts = {
    400: 'data:font/woff2;base64,',
    500: 'data:font/woff2;base64,',
    600: 'data:font/woff2;base64,',
    700: 'data:font/woff2;base64,',
};
const en = renderCvHtml(cvs.en, 'en', fonts);
const nl = renderCvHtml(cvs.nl, 'nl', fonts);
// Inter's latin subset (@fontsource/inter): a character outside it falls back to a system font that Chromium embeds as
// Type 3, which text extraction garbles.
const outsideLatinSubset =
    /[^\t\n\r\u0020-\u00FF\u0131\u0152\u0153\u02BB\u02BC\u02C6\u02DA\u02DC\u2000-\u206F\u20AC\u2122\u2191\u2193\u2212\u2215]/gu;
const headingsOf = (html: string): string[] => [...html.matchAll(/<h2>([^<]*)<\/h2>/g)].map((m) => m[1] ?? '');

describe('renderCvHtml', () => {
    it('escapes every value it prints', () => {
        expect(escapeHtml(`D’M&S <b>"x" 'y'`)).toBe('D’M&amp;S &lt;b&gt;&quot;x&quot; &#39;y&#39;');
        expect(en).toContain('<h3 class="company">D’M&amp;S');
        expect(en).toContain('HTML &amp; CSS');
        expect(en).not.toContain('D’M&S');
    });

    it('prints the standard headings in reading order', () => {
        expect(headingsOf(en)).toEqual(['Profile', 'Experience', 'Selected work', 'Skills', 'Education']);
        expect(headingsOf(nl)).toEqual(['Profiel', 'Werkervaring', 'Geselecteerd werk', 'Vaardigheden', 'Opleiding']);
    });

    it('prints only the work entries that have PDF copy, under their PDF title', () => {
        expect(en).toContain('Browser tests of the core app: 6.6 to 3.6 minutes per run');
        expect(en).not.toContain('Deterministic bank testing');
        expect(en).not.toContain('Teaching and hiring');
    });

    it('leaves out the parts of the CV page that read it as a pull request', () => {
        const { state, reviewers, checks } = cvs.en.review;
        expect(
            [state, reviewers.title, reviewers.team.name, checks.passed].filter((text) => en.includes(text)),
        ).toEqual([]);
    });

    it('prints one degree, and the 6.6 to 3.6 minutes result once', () => {
        const [, education = ''] = en.split('<h2>Education</h2>');
        expect(education.match(/<dt>/g)).toHaveLength(1);
        expect(education).toContain('Bachelor, Digital Design &amp; Development (Devine), Howest');
        expect(en.match(/6\.6/g)).toHaveLength(1);
        expect(nl.match(/6,6/g)).toHaveLength(1);
    });

    it('ends the platform role with the sentence the page leaves to the skills', () => {
        expect(en).toContain('ship with confidence. I build with AI agents every day, and I review every change');
    });

    it('ends the skills with one projects row that links to the site section, without screenshots', () => {
        expect(en).toContain(
            '<dt>Projects</dt><dd>A design system (@lsvt/ui), a design-system adoption tracker (ds-pulse) and a UI text usage tracker (text-pulse). More on <a href="https://larsvanderheydt.github.io/#projects">larsvanderheydt.github.io/#projects</a></dd></dl>',
        );
        expect(nl).toContain('<dt>Projecten</dt><dd>Een design system (@lsvt/ui)');
        expect(en).not.toContain('<img');
    });

    it('names each employer once, the current one with its group', () => {
        expect(en.match(/<h3 class="company">Tripletex /g)).toHaveLength(1);
        expect(en).toContain('Tripletex <span>· Oslo, Norway · part of the Visma group</span>');
        expect(en).toContain('Bouwsoft <span>· Meetkerke, Belgium</span>');
    });

    it('uses only characters the embedded Inter subset has', () => {
        expect(en.match(outsideLatinSubset)).toBeNull();
        expect(nl.match(outsideLatinSubset)).toBeNull();
    });

    it('writes contact links as plain text a reader can type', () => {
        expect(en).toContain('>linkedin.com/in/lars-vanderheydt</a>');
        expect(en).toContain('>larsvanderheydt.github.io</a>');
        expect(nl).toContain('<html lang="nl">');
    });
});

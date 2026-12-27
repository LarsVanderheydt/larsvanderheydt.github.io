import { describe, expect, it } from 'vitest';

import { projectIds } from '../routing/page';
import { cvs } from './cv';
import { cvMarkdown, llmsTxt } from './plainText';

const cv = cvs.en;
const site = 'https://larsvanderheydt.github.io';

const missingFrom = (text: string, facts: string[]): string[] => facts.filter((fact) => !text.includes(fact));

const hrefsIn = (text: string): string[] => [...text.matchAll(/\]\(([^)]*)\)/g)].map(([, href]) => href);

describe.each([
    ['llms.txt', llmsTxt(cv)],
    ['cv.md', cvMarkdown(cv)],
])('%s', (_, text) => {
    it('names Lars, his contact details, his languages and every project', () => {
        expect(text.startsWith(`# ${cv.name}\n`)).toBe(true);
        const projects = cv.projects.items.flatMap((p) => [p.name, p.what]);
        expect(missingFrom(text, [cv.email, ...cv.links.map((l) => l.href), ...cv.languages, ...projects])).toEqual([]);
    });

    it('links to every project page, with absolute addresses only', () => {
        const hrefs = hrefsIn(text);
        expect(hrefs).toEqual(expect.arrayContaining(projectIds.map((id) => `${site}/projects/${id}/`)));
        expect(hrefs.filter((href) => !href.startsWith('https://'))).toEqual([]);
    });

    it('has no gaps where content is missing', () => {
        expect(text).not.toMatch(/undefined|\[object|\n{3}/);
    });
});

describe('llms.txt', () => {
    it('links to the CV in every form', () => {
        expect(hrefsIn(llmsTxt(cv))).toEqual(
            expect.arrayContaining([
                `${site}/cv/`,
                `${site}/cv.md`,
                `${site}/lars-vanderheydt-cv.pdf`,
                `${site}/lars-vanderheydt-cv-nl.pdf`,
            ]),
        );
    });
});

describe('llms.txt and About', () => {
    it('links to the page, whose places and games are in neither file', () => {
        expect(hrefsIn(llmsTxt(cv))).toContain(`${site}/about/`);
        expect(llmsTxt(cv) + cvMarkdown(cv)).not.toContain('Trolltunga');
    });
});

describe('cv.md', () => {
    it('holds every section of the CV', () => {
        const facts = [
            ...Object.values(cv.sections).map((s) => `## ${s.title}`),
            ...cv.roles.flatMap((r) => [r.title, r.company, r.period, r.summary, ...r.details]),
            ...cv.work.flatMap((w) => [w.title, w.summary, ...w.details]),
            ...cv.strengths.flatMap((s) => [s.title, s.body, ...s.how, s.proof]),
            ...cv.skills.flatMap((s) => s.items.flatMap((i) => [i.name, i.detail])),
            ...cv.education.map((e) => e.degree),
            `[How that works](${site}/projects/agent-review-pipeline/)`,
        ];
        expect(missingFrom(cvMarkdown(cv), facts)).toEqual([]);
    });
});

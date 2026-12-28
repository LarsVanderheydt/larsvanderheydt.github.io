import { describe, expect, it } from 'vitest';

import { pageFromPath, projectIds } from '../routing/page';
import { cvs, unfilledPrompts, unfilledPromptsMessage } from './cv';
import type { Cv, RichText } from './cv';

const period = /^\d{4}(–(\d{4}|now|nu))?$/;
const languages = Object.entries(cvs);

const hrefsIn = (text: RichText): string[] => text.flatMap((part) => (typeof part === 'string' ? [] : [part.href]));

const richTexts = ({ home, about, skills }: Cv): RichText[] => [
    home.intro,
    home.doDont.lead,
    ...home.doDont.dos,
    ...home.doDont.donts,
    about.games.collection,
    ...skills.flatMap((s) => (s.note ? [s.note] : [])),
];

const isSitePage = (href: string): boolean => href.startsWith('/') && pageFromPath(href) !== null;

describe.each(languages)('cv content (%s)', (_, cv) => {
    it('uses unique work titles, since they are React keys and anchors', () => {
        const titles = cv.work.map((w) => w.title);
        expect(new Set(titles).size).toBe(titles.length);
    });

    it('backs every strength with how and proof', () => {
        expect(cv.strengths.filter((s) => s.how.length === 0 || s.proof === '')).toEqual([]);
    });

    it('gives every work item something to expand', () => {
        expect(cv.work.filter((w) => w.details.length === 0)).toEqual([]);
    });

    it('gives every work item on the PDF at least one bullet', () => {
        expect(cv.work.filter((w) => w.pdf?.bullets.length === 0)).toEqual([]);
    });

    it('names an employer on the PDF that has roles', () => {
        expect(cv.roles.map((r) => r.company)).toContain(cv.pdf.employer.company);
    });

    it('writes every period as "YYYY", "YYYY–YYYY" or "YYYY–now"', () => {
        const periods = [...cv.work, ...cv.roles, ...cv.education, ...cv.projects.items].map((item) => item.period);
        expect(periods.filter((p) => !period.test(p))).toEqual([]);
    });

    it('links only to https or mailto', () => {
        const projectLinks = cv.projects.items.flatMap((p) => p.links ?? []);
        expect(
            [...cv.links, ...cv.company.sources, ...projectLinks].filter((l) => !l.href.startsWith('https://')),
        ).toEqual([]);
        expect(cv.pdf.siteUrl).toMatch(/^https:\/\//);
        expect(cv.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]+$/);
    });

    it('links the copy only to pages of this site or https', () => {
        const hrefs = [...richTexts(cv).flatMap(hrefsIn), cv.review.reviewers.author.href, cv.review.checks.runs.href];
        expect(hrefs.filter((href) => !isSitePage(href) && !href.startsWith('https://'))).toEqual([]);
    });

    it('links the company page from a word that is in the intro', () => {
        expect(cv.intro).toContain(cv.company.linkText);
    });

    it('lists every project page, in display order', () => {
        expect(cv.projects.items.map((p) => p.id)).toEqual([...projectIds]);
    });

    it('gives every project 2 to 5 points on how it works', () => {
        expect(cv.projects.items.filter((p) => p.how.length < 2 || p.how.length > 5)).toEqual([]);
    });

    it('gives every project either public links or a note on why there are none', () => {
        expect(cv.projects.items.filter((p) => !p.links?.length === (p.note === undefined))).toEqual([]);
    });

    it('gives every project a flow or at least one screenshot, each screenshot with a caption', () => {
        expect(cv.projects.items.filter((p) => p.flow === undefined && !p.screenshots?.length)).toEqual([]);
        expect(cv.projects.items.flatMap((p) => p.screenshots ?? []).filter((shot) => !shot.caption)).toEqual([]);
    });

    it('keeps every flow loop inside its steps', () => {
        const flows = cv.projects.items.flatMap((p) => (p.flow ? [p.flow] : []));
        expect(
            flows.filter((f) => f.loop && (f.loop.from < 1 || f.loop.from >= f.loop.to || f.loop.to > f.steps.length)),
        ).toEqual([]);
    });

    it('uses no em dashes', () => {
        expect(JSON.stringify(cv)).not.toContain('—');
    });

    it('gives the year of the move only on About', () => {
        const { about, ...rest } = cv;
        expect(about.lead).toContain('2027');
        expect(JSON.stringify(rest)).not.toContain('2027');
    });

    it('tells the 6.6 to 3.6 minutes result once on the site, and once on the PDF', () => {
        const site = { ...cv, pdf: null, work: cv.work.map((w) => ({ ...w, pdf: null })) };
        const pdf = [cv.pdf, cv.work.map((w) => w.pdf)];
        expect(JSON.stringify(site).match(/6[.,]6/g)).toHaveLength(1);
        expect(cv.work.filter((w) => /6[.,]6/.test(w.title))).toHaveLength(1);
        expect(JSON.stringify(pdf).match(/6[.,]6/g)).toHaveLength(1);
    });

    it('never says "at a glance, in either language', () => {
        const text = JSON.stringify(cv).toLowerCase();
        expect(text).not.toContain('at a glance');
        expect(text).not.toContain('in één oogopslag');
    });
});

const sameYears = (value: string): string => value.replace('nu', 'now');

const shape = (cv: Cv): unknown => ({
    copyLinks: richTexts(cv).map(hrefsIn),
    home: [Object.keys(cv.home.eras), cv.review.reviewers.author.href, cv.review.checks.runs.href],
    about: { spot: [cv.about.favouriteSpot.place, cv.about.favouriteSpot.name] },
    work: cv.work.map((w) => [sameYears(w.period), w.details.length, w.tags.length, w.pdf?.bullets.length]),
    roles: cv.roles.map((r) => [r.company, sameYears(r.period), r.details.length, r.pdfSummaryEnd !== undefined]),
    company: [
        cv.company.stats.length,
        cv.company.sections.map((sec) => sec.stats.length),
        cv.company.sources.map((so) => so.href),
    ],
    strengths: cv.strengths.map((s) => s.how.length),
    projects: cv.projects.items.map((p) => [
        p.id,
        p.name,
        sameYears(p.period),
        p.home.body.length,
        p.how.length,
        p.fact?.value,
        p.tags.length,
        p.screenshots?.map((shot) => [shot.src, shot.caption !== undefined]),
        p.flow?.steps.map((step) => step.owner),
        p.flow?.loop && [p.flow.loop.from, p.flow.loop.to],
        p.links?.map((link) => link.href),
        p.note !== undefined,
    ]),
    skills: cv.skills.map((s) => [s.items.length, s.pdfLine !== '', s.note !== undefined]),
    education: cv.education.length,
    languages: cv.languages.length,
    links: cv.links,
    email: cv.email,
    pdf: {
        headings: Object.values(cv.pdf.headings).map((h) => h !== ''),
        lineLabels: Object.values(cv.pdf.lineLabels).map((l) => l !== ''),
        coreSkills: cv.pdf.coreSkills.length,
        employer: cv.pdf.employer.company,
        siteUrl: cv.pdf.siteUrl,
        projects: Object.values(cv.pdf.projects).map((v) => v !== ''),
    },
});

// A translation that drifts (an entry added to one language only) fails here instead of on the live site.
describe('translations', () => {
    it('keeps Dutch in step with English', () => {
        expect(shape(cvs.nl)).toEqual(shape(cvs.en));
    });
});

describe('unfilledPrompts', () => {
    it('finds every bracketed writing prompt, however deep it sits', () => {
        const cv = {
            intro: 'Tools I built. [Intro: why you build tools.]',
            items: [{ why: '[Why: the problem.]', fact: { label: '[Fact: one number]', value: '[n]' } }],
            caption: ['[Caption: one line.]'],
        };
        expect(unfilledPrompts(cv)).toEqual([
            'Tools I built. [Intro: why you build tools.]',
            '[Why: the problem.]',
            '[Fact: one number]',
            '[n]',
            '[Caption: one line.]',
        ]);
    });

    it('catches a prompt in any language and case, and a bare [n] number', () => {
        const cv = {
            why: '[Waarom: het probleem dat je zag.]',
            caption: 'Shown here. [bijschrift: één regel]',
            projects: [{ how: [{ body: '[Detail: one step]' }] }],
            fact: { value: '[n]', label: 'commits' },
            stat: { value: ' [N] ' },
        };
        expect(unfilledPrompts(cv)).toEqual([
            '[Waarom: het probleem dat je zag.]',
            'Shown here. [bijschrift: één regel]',
            '[Detail: one step]',
            '[n]',
            ' [N] ',
        ]);
    });

    it('lets written copy and other brackets through', () => {
        expect(
            unfilledPrompts({
                why: 'I wanted rules an editor can check.',
                value: '18 [n]',
                note: '[Draft]',
                t: '[1, 2]',
            }),
        ).toEqual([]);
        expect(unfilledPrompts({ why: 'Why: a reason', count: 18, links: undefined })).toEqual([]);
    });
});

describe('unfilledPromptsMessage', () => {
    it('lists each prompt under its language', () => {
        expect(unfilledPromptsMessage({ en: { why: '[Why: x]' }, nl: { fact: '[n]' } })).toBe(
            'Refusing to render: 2 writing prompts are still in src/content:\n  en: [Why: x]\n  nl: [n]',
        );
    });

    it('is null once every prompt is filled in', () => {
        expect(unfilledPromptsMessage({ en: { why: 'Written.' }, nl: { why: 'Geschreven.' } })).toBeNull();
    });
});

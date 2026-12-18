import type { Lang } from '../i18n/lang';
import type { ProjectId } from '../routing/page';
import { en } from './en';
import { nl } from './nl';

// Bracketed writing prompts (`[Why: …`, `[Waarom: …`) and bare `[n]` number placeholders still wait for Lars's own words.
const promptPattern = /\[\p{L}+:|^\s*\[n\]\s*$/iu;

export type Work = {
    title: string;
    period: string;
    summary: string;
    details: string[];
    tags: string[];
    // Absent keeps the entry off the PDF, which has room for fewer entries than the site.
    pdf?: { title: string; bullets: string[] };
};

export type Strength = {
    title: string;
    body: string;
    how: string[];
    proof: string;
};

export type Skill = { name: string; detail: string };

export type Stat = { value: string; label: string };

export type CompanyPage = {
    // The word in the intro that links to the page; it must appear in the intro text.
    linkText: string;
    back: string;
    title: string;
    lead: string;
    stats: Stat[];
    sections: { title: string; body: string; stats: Stat[] }[];
    sourcesTitle: string;
    sourcesNote: string;
    sources: { label: string; href: string }[];
};

// No src renders a labelled placeholder frame in its place.
export type ScreenshotContent = { src?: string; alt: string; placeholder: string; caption?: string };

export type FlowStep = {
    // Drives the step's dot shape and fill; ownerLabel is the word shown, so colour is never the only cue.
    owner: 'me' | 'agent' | 'auto';
    ownerLabel: string;
    name: string;
    body: string;
};

export type Flow = {
    title: string;
    steps: FlowStep[];
    // from and to are 1-based step numbers; the way back runs under that range.
    loop?: { from: number; to: number; text: string };
    caption: string;
};

export type Project = {
    id: ProjectId;
    name: string;
    kind: string;
    period: string;
    what: string;
    why: string;
    how: { title: string; body: string }[];
    // Left out when the screenshot says more than one number would.
    fact?: Stat;
    tags: string[];
    // Shown on the project page before the screenshots.
    flow?: Flow;
    // The CV shows only the first, small; the project page shows them all. A project without any needs a flow.
    screenshots?: [ScreenshotContent, ...ScreenshotContent[]];
    // A public link, or a note on why there is none.
    link?: { label: string; href: string };
    note?: string;
};

export type Role = {
    company: string;
    location: string;
    title: string;
    period: string;
    summary: string;
    details: string[];
};

// Copy only the PDF (pdf/template.ts) prints; the site does not show it.
export type CvPdf = {
    headings: { profile: string; experience: string; work: string; skills: string; education: string };
    lineLabels: { contact: string; languages: string; coreSkills: string };
    status: string;
    profile: string;
    coreSkills: string[];
    // The PDF names the current employer once, above its roles, with this context.
    employer: { company: string; group: string; note: string };
    siteUrl: string;
    // The PDF prints the line followed by a link to the site's Projects section.
    projects: { label: string; line: string };
};

export type SectionId = 'experience' | 'work' | 'projects' | 'strengths' | 'skills' | 'ai' | 'personal';

export type Cv = {
    languageName: string;
    labels: {
        skipLink: string;
        introduction: string;
        sections: string;
        topics: string;
        education: string;
        languages: string;
        darkMode: string;
        lightMode: string;
        downloadCv: string;
        // Written in the other language, since it points at the PDF in that language.
        otherLanguageCv: string;
        contact: string;
        projectWhy: string;
        projectHow: string;
        builtWith: string;
        // Followed by the project's name.
        readMore: string;
        otherProjects: string;
        // Followed by the screenshot's alt text, as the name of the link that opens it in the dialog.
        enlarge: string;
        close: string;
        previousScreenshot: string;
        nextScreenshot: string;
    };
    // The side nav lists sections in key order, so keep the keys in page order.
    sections: Record<SectionId, { nav: string; title: string }>;
    name: string;
    role: string;
    status: { employer: string; move: string };
    location: string;
    pitch: string;
    intro: string;
    company: CompanyPage;
    email: string;
    links: { label: string; href: string }[];
    strengths: Strength[];
    workStats: Stat[];
    work: Work[];
    projects: { intro: string; items: Project[] };
    ai: { intro: string; practices: { title: string; body: string }[] };
    roles: Role[];
    // pdfLine is the group's one-line summary on the PDF.
    skills: { group: string; pdfLine: string; items: Skill[] }[];
    // School is optional because a secondary school entry reads fine on its track alone.
    education: { school?: string; degree: string; period: string }[];
    languages: string[];
    personal: { label: string; value: string; href?: string }[];
    pdf: CvPdf;
};

export const cvs: Record<Lang, Cv> = { en, nl };

const stringsIn = (value: unknown): string[] => {
    if (typeof value === 'string') return [value];
    if (Array.isArray(value)) return value.flatMap(stringsIn);
    if (typeof value === 'object' && value !== null) return Object.values(value).flatMap(stringsIn);
    return [];
};

/** Every string in {@link Cv} copy that still holds a writing prompt; pdf/render.js and `vite build` refuse to run while any do. */
export const unfilledPrompts = (cv: unknown): string[] => stringsIn(cv).filter((s) => promptPattern.test(s));

/** Why pdf/render.js and `vite build` refuse to run, or null once every prompt in {@link cvs} is filled in. */
export const unfilledPromptsMessage = (all: Record<string, unknown>): string | null => {
    const lines = Object.entries(all).flatMap(([lang, cv]) => unfilledPrompts(cv).map((p) => `  ${lang}: ${p}`));
    return lines.length === 0
        ? null
        : `Refusing to render: ${lines.length} writing prompts are still in src/content:\n${lines.join('\n')}`;
};

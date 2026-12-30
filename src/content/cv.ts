import type { Lang } from '../i18n/lang';
import type { ProjectId } from '../routing/page';
import type { CheckName } from './checks';
import { en } from './en';
import type { FavouriteGameId } from './games';
import { nl } from './nl';
import type { GlobeView, PlaceId, Region, StopId, TripId } from './places';

// Bracketed writing prompts (`[Why: …`, `[Waarom: …`) and bare `[n]` number placeholders still wait for Lars's own words.
const promptPattern = /\[\p{L}+:|^\s*\[n\]\s*$/iu;

// Copy with links inside it: plain strings and links, printed one after the other.
export type RichText = (string | { text: string; href: string })[];

export type PageMeta = { title: string; description: string };

export type Work = {
    title: string;
    period: string;
    summary: string;
    details: string[];
    tags: string[];
    // Absent keeps the entry off the PDF, which has room for fewer entries than the site.
    // Its own period when the PDF tells only part of the entry.
    pdf?: { title: string; period?: string; bullets: string[] };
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
    // The home page tells why the project exists; the project page starts from what it is, so nothing is said twice.
    home: { lead: string; body: string[]; link: string };
    cvLine: string;
    what: string;
    how: { title: string; body: string }[];
    // Left out when the screenshot says more than one number would.
    fact?: Stat;
    tags: string[];
    // Shown on the project page before the screenshots.
    flow?: Flow;
    // The CV shows only the first, small; the project page shows them all. A project without any needs a flow.
    screenshots?: [ScreenshotContent, ...ScreenshotContent[]];
    // Public links, or a note on why there are none.
    links?: { label: string; href: string }[];
    note?: string;
};

export type Role = {
    company: string;
    location: string;
    title: string;
    period: string;
    summary: string;
    // The PDF ends the summary with it; the CV page says it under skills instead.
    pdfSummaryEnd?: string;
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

// The looks of the home page's dialog, oldest first.
export type EraId = 'bevel' | 'gloss' | 'flat' | 'tokens';

export type Era = { label: string; caption: string };

export type Reviewer = { name: string; role: string };

export type Home = {
    meta: PageMeta;
    eyebrow: string;
    headline: string;
    intro: RichText;
    dialog: { question: string; projects: string; cv: string; legend: string; close: string };
    eras: Record<EraId, Era>;
    doDont: {
        title: string;
        lead: RichText;
        doTitle: string;
        dos: [RichText, RichText, RichText];
        dontTitle: string;
        donts: [RichText, RichText, RichText];
    };
    contact: { copy: string; copied: string; copyFailed: string };
    // The two files vite.config.ts writes from this content.
    agents: { title: string; body: string; summaryFile: string; cvFile: string };
};

// The CV read as a pull request; none of it is on the PDF.
export type Review = {
    label: string;
    // The pill above the role in the CV's intro.
    state: string;
    reviewers: {
        title: string;
        author: Reviewer & { href: string; linkLabel: string };
        team: Reviewer & { state: string };
    };
    checks: {
        title: string;
        passed: string;
        runs: { text: string; href: string };
        reasons: Record<CheckName, string>;
    };
};

// Sentences with a name or number in them are split around it, since {@link unfilledPrompts} cannot look inside a function.
export type GlobeLabels = {
    canvas: string;
    viewsLabel: string;
    views: Record<GlobeView, string>;
    // Stop and start the slow turn of the whole globe.
    pause: string;
    turn: string;
    tripsLabel: string;
    // The button that opens the trip, and the short name beside its line on the map.
    openTrip: Record<TripId, string>;
    tripNames: Record<TripId, string>;
    // "stop 2 of 6".
    stop: string;
    of: string;
    // Followed by the first stop's name, on the last step of a loop.
    backIn: string;
    endOfTrip: string;
    previous: string;
    next: string;
    notExact: string;
    dragHint: string;
    // Follows the number of places.
    outsideEurope: string;
};

type TripCopy = { name: string };

export type About = {
    meta: PageMeta;
    lead: string;
    placesTitle: string;
    placesIntro: string;
    // Left out when the map cannot load.
    placesHint: string;
    regions: Record<Region, string>;
    names: Record<StopId, string>;
    countries: Record<PlaceId, string>;
    // Beside the name in the list, for the places Lars has lived.
    livedNotes: { ostend: string; oslo: string };
    // The button beside a place that has a photo.
    photo: string;
    favouriteSpot: { place: PlaceId; name: string; note: string; text: string };
    trips: {
        // `and` leads up to `back`, the button for the last step of the loop.
        west: TripCopy & { how: string; and: string; back: string };
        // Followed by the mountain, once content/places.ts has one.
        senja: TripCopy & { hiked: string };
    };
    globe: GlobeLabels;
    games: {
        title: string;
        intro: string;
        why: Record<FavouriteGameId, string>;
        collection: RichText;
        otherTitle: string;
    };
};

export type SectionId = 'experience' | 'work' | 'projects' | 'strengths' | 'skills';

export type Cv = {
    languageName: string;
    labels: {
        skipLink: string;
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
        // Read out after the name of a link to another site.
        newTab: string;
        mainNav: string;
        home: string;
        about: string;
        cv: string;
        backToProjects: string;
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
    home: Home;
    about: About;
    review: Review;
    intro: string;
    company: CompanyPage;
    email: string;
    links: { label: string; href: string }[];
    strengths: Strength[];
    work: Work[];
    projects: { items: Project[] };
    roles: Role[];
    // pdfLine is the group's one-line summary on the PDF; the CV page prints the note after the skills' names.
    skills: { group: string; pdfLine: string; note?: RichText; items: Skill[] }[];
    education: { school: string; degree: string; period: string }[];
    languages: string[];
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

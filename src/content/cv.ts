import type { Lang } from '../i18n/lang';
import { en } from './en';
import { nl } from './nl';

export type Work = {
    title: string;
    period: string;
    summary: string;
    details: string[];
    tags: string[];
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

export type Role = {
    company: string;
    location: string;
    title: string;
    period: string;
    summary: string;
    details: string[];
};

export type SectionId = 'strengths' | 'work' | 'ai' | 'experience' | 'skills' | 'personal';

export type Cv = {
    languageName: string;
    labels: {
        skipLink: string;
        introduction: string;
        sections: string;
        focusAreas: string;
        topics: string;
        education: string;
        languages: string;
        darkMode: string;
        lightMode: string;
        downloadCv: string;
    };
    sections: Record<SectionId, { nav: string; title: string }>;
    name: string;
    role: string;
    location: string;
    pitch: string;
    intro: string;
    company: CompanyPage;
    email: string;
    links: { label: string; href: string }[];
    focus: { title: string; body: string }[];
    strengths: Strength[];
    work: Work[];
    ai: { intro: string; practices: { title: string; body: string }[] };
    roles: Role[];
    skills: { group: string; items: Skill[] }[];
    // School is optional because a secondary school entry reads fine on its track alone.
    education: { school?: string; degree: string; period: string }[];
    languages: string[];
    personal: { label: string; value: string; href?: string }[];
};

export const cvs: Record<Lang, Cv> = { en, nl };

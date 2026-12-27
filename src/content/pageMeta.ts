import type { Page } from '../routing/page';
import type { Cv, PageMeta } from './cv';

/** The title and description of a page; the English ones are also written by hand in the page's HTML entry. */
export const pageMeta = (cv: Cv, page: Page): PageMeta => {
    if (page === 'home') return cv.home.meta;
    if (page === 'about') return cv.about.meta;
    if (page === 'company') return { title: `${cv.company.title} · ${cv.name}`, description: cv.company.lead };
    const project = cv.projects.items.find((p) => page === `project:${p.id}`);
    return project
        ? { title: `${project.name} · ${cv.name}`, description: project.what }
        : { title: `${cv.name}, ${cv.role}`, description: cv.pitch };
};

import type { SectionId } from '../content/cv';
import { pageFromPath, pagePaths } from './page';

// The CV sections that were on the home page; `projects` is left out because the home page has its own.
const cvSections: readonly string[] = ['experience', 'work', 'strengths', 'skills', 'ai', 'personal'] satisfies Exclude<
    SectionId,
    'projects'
>[];

/** Where an old link to a CV section on the home page belongs now, or null when the address is fine as it is. */
export const legacyHashTarget = ({ pathname, search, hash }: Pick<Location, 'pathname' | 'search' | 'hash'>) =>
    pageFromPath(pathname) === 'home' && cvSections.includes(hash.slice(1)) ? `${pagePaths.cv}${search}${hash}` : null;

/** Rewrites the address of an old link in place, so it never becomes a history entry; true when it did. */
export const forwardLegacyHash = (): boolean => {
    const target = legacyHashTarget(location);
    if (target) history.replaceState(history.state, '', target);
    return target !== null;
};

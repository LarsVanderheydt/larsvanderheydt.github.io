import { pageFromPath, pagePaths, projectIds } from './page';

const cv = (id: string): string => `${pagePaths.cv}#${id}`;

// Sections that were on the home page or the CV, and where their content is now.
const targets = new Map<string, string>([
    ...['experience', 'work', 'strengths', 'skills'].map((id): [string, string] => [id, cv(id)]),
    ['ai', cv('skills')],
    ['personal', pagePaths.about],
    ['about', pagePaths.about],
    ...projectIds.map((id): [string, string] => [`project-${id}`, pagePaths[`project:${id}`]]),
]);

/** Where an old link to a section of the home page or the CV belongs now, or null when the address is fine as it is. */
export const legacyHashTarget = ({
    pathname,
    search,
    hash,
}: Pick<Location, 'pathname' | 'search' | 'hash'>): string | null => {
    const page = pageFromPath(pathname);
    const target = targets.get(hash.slice(1));
    if (!target || (page !== 'home' && page !== 'cv')) return null;
    const [path, section] = target.split('#');
    if (page === 'cv' && target === pagePaths.cv + hash) return null;
    return path + search + (section ? `#${section}` : '');
};

/** Rewrites the address of an old link in place, so it never becomes a history entry; true when it did. */
export const forwardLegacyHash = (): boolean => {
    const target = legacyHashTarget(location);
    if (target) history.replaceState(history.state, '', target);
    return target !== null;
};

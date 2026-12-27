// Display order on the home page and the CV; each id has its own page at /projects/<id>/ and an HTML entry in vite.config.ts.
export const projectIds = ['lsvt-ui', 'ds-pulse', 'text-pulse', 'agent-review-pipeline'] as const;

export type ProjectId = (typeof projectIds)[number];

export type Page = 'home' | 'about' | 'cv' | 'company' | `project:${ProjectId}`;

export const pagePaths: Record<Page, string> = {
    home: '/',
    about: '/about/',
    cv: '/cv/',
    company: '/tripletex/',
    ...(Object.fromEntries(projectIds.map((id) => [`project:${id}`, `/projects/${id}/`])) as Record<
        `project:${ProjectId}`,
        string
    >),
};

const pagesByPath = new Map<string, Page>(
    Object.entries(pagePaths).map(([page, path]) => [path.replace(/\/+$/, ''), page as Page]),
);

// Null for any other path, so links to files or unknown pages keep the browser's own navigation.
export const pageFromPath = (path: string): Page | null =>
    pagesByPath.get(path.replace(/\/index\.html$/, '').replace(/\/+$/, '')) ?? null;

export const projectOf = (page: Page): ProjectId | null =>
    page.startsWith('project:') ? (page.slice('project:'.length) as ProjectId) : null;

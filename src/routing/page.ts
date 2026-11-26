export type Page = 'cv' | 'company';

export const pagePaths: Record<Page, string> = { cv: '/', company: '/tripletex/' };

// Null for any other path, so links to files or unknown pages keep the browser's own navigation.
export const pageFromPath = (path: string): Page | null => {
    const trimmed = path.replace(/\/+$/, '');
    if (trimmed === '' || trimmed === '/index.html') return 'cv';
    if (trimmed === '/tripletex' || trimmed === '/tripletex/index.html') return 'company';
    return null;
};

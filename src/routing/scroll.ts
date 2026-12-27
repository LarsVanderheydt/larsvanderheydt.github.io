import type { Page } from './page';

export type Navigation = {
    from: Page;
    to: Page;
    hash: string;
    via: 'link' | 'history';
    // Where the visitor last left `to`, if they were there.
    saved: number | undefined;
};

export type ScrollTo = { hash: string } | { top: number } | 'browser';

const keepsScroll = (page: Page): boolean => page === 'home' || page === 'about' || page === 'cv';

const isSubPageOfCv = (page: Page): boolean => page === 'company' || page.startsWith('project:');

/** Where the page opens after a switch; `browser` leaves the position the browser restored by itself. */
export const scrollAfter = ({ from, to, hash, via, saved }: Navigation): ScrollTo => {
    if (via === 'history') {
        if (keepsScroll(to) && saved !== undefined) return { top: saved };
        return hash ? { hash } : 'browser';
    }
    if (hash) return { hash };
    return { top: to === 'cv' && isSubPageOfCv(from) ? (saved ?? 0) : 0 };
};

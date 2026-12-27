import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import { forwardLegacyHash } from './legacyHash';
import { pageFromPath } from './page';
import type { Page } from './page';
import { scrollAfter } from './scroll';
import type { Navigation } from './scroll';

const prefersReducedMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

const isPlainClick = (e: MouseEvent): boolean =>
    e.button === 0 && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

const currentPage = (): Page => pageFromPath(location.pathname) ?? 'home';

// Swaps the page in place instead of reloading, so the header, aurora and sidebar never jump.
export const usePage = (): Page => {
    const [page, setPage] = useState<Page>(currentPage);
    const shown = useRef(page);
    // Trails `shown` until the view transition swaps the page, and `scrollY` belongs to this one.
    const rendered = useRef(page);
    const scrolls = useRef<Partial<Record<Page, number>>>({});

    useEffect(() => {
        const show = (to: Page, hash: string, via: Navigation['via']): void => {
            scrolls.current[rendered.current] = scrollY;
            const scroll = scrollAfter({ from: shown.current, to, hash, via, saved: scrolls.current[to] });
            shown.current = to;
            const apply = (): void => {
                flushSync(() => setPage(to));
                rendered.current = to;
                if (scroll === 'browser') return;
                if ('top' in scroll) window.scrollTo({ top: scroll.top, behavior: 'instant' });
                else
                    (document.getElementById(scroll.hash.slice(1)) ?? document.body).scrollIntoView({
                        behavior: 'instant',
                    });
            };
            if (!document.startViewTransition || prefersReducedMotion()) return apply();
            // Rejects when the next navigation cuts the animation short; the page itself has switched by then.
            document.startViewTransition(apply).ready.catch(() => {});
        };

        const onClick = (e: MouseEvent): void => {
            const link = e.target instanceof Element ? e.target.closest('a') : null;
            if (!link || link.target || !isPlainClick(e)) return;
            const url = new URL(link.href);
            const next = pageFromPath(url.pathname);
            if (url.origin !== location.origin || !next) return;
            const isSamePage = next === shown.current;
            if (isSamePage && url.hash) return;
            e.preventDefault();
            const address = url.pathname + location.search + url.hash;
            if (isSamePage) {
                if (location.hash) history.pushState(null, '', address);
                window.scrollTo({ top: 0 });
                return;
            }
            history.pushState(null, '', address);
            show(next, url.hash, 'link');
        };

        // Also runs when the hash of the open page changes, which the browser scrolls to by itself.
        const onPop = (): void => {
            const isForwarded = forwardLegacyHash();
            const next = currentPage();
            if (next !== shown.current) show(next, location.hash, isForwarded ? 'link' : 'history');
            // The browser looked for the old id, which is gone.
            else if (isForwarded) document.getElementById(location.hash.slice(1))?.scrollIntoView();
        };

        document.addEventListener('click', onClick);
        window.addEventListener('popstate', onPop);
        return () => {
            document.removeEventListener('click', onClick);
            window.removeEventListener('popstate', onPop);
        };
    }, []);

    return page;
};

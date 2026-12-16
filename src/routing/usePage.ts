import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import { pageFromPath } from './page';
import type { Page } from './page';

const prefersReducedMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

const isPlainClick = (e: MouseEvent): boolean =>
    e.button === 0 && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

// Swaps the main column in place instead of reloading, so the header, aurora and sidebar never jump.
export const usePage = (): Page => {
    const [page, setPage] = useState<Page>(() => pageFromPath(location.pathname) ?? 'cv');
    const cvScroll = useRef(0);

    useEffect(() => {
        const show = (next: Page, hash: string): void => {
            const apply = (): void => {
                flushSync(() => setPage(next));
                const target = hash ? document.getElementById(hash.slice(1)) : null;
                if (target) target.scrollIntoView({ behavior: 'instant' });
                // A sub-page opens at its top, even when its link sat far down the page before it.
                else window.scrollTo({ top: next === 'cv' ? cvScroll.current : 0, behavior: 'instant' });
            };
            if (document.startViewTransition && !prefersReducedMotion()) document.startViewTransition(apply);
            else apply();
        };

        const onClick = (e: MouseEvent): void => {
            const link = e.target instanceof Element ? e.target.closest('a') : null;
            if (!link || link.target || !isPlainClick(e)) return;
            const url = new URL(link.href);
            const next = pageFromPath(url.pathname);
            if (url.origin !== location.origin || !next || url.pathname === location.pathname) return;
            e.preventDefault();
            if (pageFromPath(location.pathname) === 'cv') cvScroll.current = scrollY;
            history.pushState(null, '', url.pathname + location.search + url.hash);
            show(next, url.hash);
        };

        const onPop = (): void => show(pageFromPath(location.pathname) ?? 'cv', location.hash);

        document.addEventListener('click', onClick);
        window.addEventListener('popstate', onPop);
        return () => {
            document.removeEventListener('click', onClick);
            window.removeEventListener('popstate', onPop);
        };
    }, []);

    return page;
};

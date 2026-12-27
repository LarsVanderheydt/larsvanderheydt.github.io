import { describe, expect, it } from 'vitest';

import { scrollAfter } from './scroll';

describe('scrollAfter a link', () => {
    it.each(['company', 'project:ds-pulse'] as const)('restores the CV when coming from %s', (from) => {
        expect(scrollAfter({ from, to: 'cv', hash: '', via: 'link', saved: 800 })).toEqual({ top: 800 });
        expect(scrollAfter({ from, to: 'cv', hash: '', via: 'link', saved: undefined })).toEqual({ top: 0 });
    });

    it.each(['home', 'about'] as const)('opens the CV at the top when coming from %s', (from) => {
        expect(scrollAfter({ from, to: 'cv', hash: '', via: 'link', saved: 800 })).toEqual({ top: 0 });
    });

    it('opens every other page at the top', () => {
        expect(scrollAfter({ from: 'cv', to: 'home', hash: '', via: 'link', saved: 800 })).toEqual({ top: 0 });
        expect(scrollAfter({ from: 'cv', to: 'company', hash: '', via: 'link', saved: 800 })).toEqual({ top: 0 });
    });

    it('goes to the section the link names, over a saved position', () => {
        const link = { from: 'project:ds-pulse', to: 'home', hash: '#projects', via: 'link', saved: 800 } as const;
        expect(scrollAfter(link)).toEqual({ hash: '#projects' });
    });
});

describe('scrollAfter Back or Forward', () => {
    it.each(['home', 'cv'] as const)('restores %s, over a section in its address', (to) => {
        const back = { from: 'project:ds-pulse', to, hash: '#projects', via: 'history' } as const;
        expect(scrollAfter({ ...back, saved: 800 })).toEqual({ top: 800 });
        expect(scrollAfter({ ...back, saved: undefined })).toEqual({ hash: '#projects' });
    });

    it('leaves the other pages where the browser put them', () => {
        expect(scrollAfter({ from: 'cv', to: 'company', hash: '', via: 'history', saved: 800 })).toBe('browser');
    });
});

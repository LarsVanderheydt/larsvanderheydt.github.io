import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';

import { SiteHeader } from './SiteHeader';

const meta: Meta<typeof SiteHeader> = {
    title: 'UI/SiteHeader',
    component: SiteHeader,
    args: { page: 'home', theme: 'dark', lang: 'en', onToggleTheme: fn(), onToggleLang: fn() },
    parameters: { layout: 'fullscreen' },
};
export default meta;

const linksIn = (canvasElement: HTMLElement): (string | null)[][] =>
    [...canvasElement.querySelectorAll('a')].map((a) => [a.textContent, a.getAttribute('href')]);

export const OnHome: StoryObj<typeof SiteHeader> = {
    play: async ({ canvas, canvasElement, userEvent, args }) => {
        await expect(canvas.getByRole('navigation', { name: 'Main' })).toBeVisible();
        await expect(linksIn(canvasElement)).toEqual([
            ['Lars Vanderheydt', '/'],
            ['Home', '/'],
            ['About', '/about/'],
            ['CV', '/cv/'],
        ]);
        await expect(canvas.getAllByRole('link', { current: 'page' }).map((a) => a.textContent)).toEqual(['Home']);
        await userEvent.click(canvas.getByRole('button', { name: 'Nederlands' }));
        await expect(args.onToggleLang).toHaveBeenCalledOnce();
        await userEvent.click(canvas.getByRole('button', { name: 'Light mode' }));
        await expect(args.onToggleTheme).toHaveBeenCalledOnce();
    },
};

export const OnAbout: StoryObj<typeof SiteHeader> = {
    args: { page: 'about' },
    play: async ({ canvas }) => {
        await expect(canvas.getAllByRole('link', { current: 'page' }).map((a) => a.textContent)).toEqual(['About']);
    },
};

export const DutchOnProjectPage: StoryObj<typeof SiteHeader> = {
    args: { page: 'project:ds-pulse', lang: 'nl' },
    globals: { lang: 'nl' },
    play: async ({ canvas, canvasElement }) => {
        await expect(linksIn(canvasElement).map(([text]) => text)).toEqual([
            'Lars Vanderheydt',
            'Home',
            'Over mij',
            'Cv',
        ]);
        await expect(canvas.queryByRole('link', { current: 'page' })).toBeNull();
    },
};

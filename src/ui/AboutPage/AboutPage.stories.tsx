import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { AboutPage } from './AboutPage';

const meta: Meta<typeof AboutPage> = {
    title: 'Pages/About',
    component: AboutPage,
    args: { theme: 'dark', lang: 'en' },
    parameters: { layout: 'fullscreen' },
};
export default meta;

export const Default: StoryObj<typeof AboutPage> = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { level: 1, name: 'About' })).toBeVisible();
        await expect(canvas.getByText(cvs.en.about.lead)).toBeVisible();
        await expect(canvas.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
            'Places',
            'Board games',
        ]);
    },
};

export const Dutch: StoryObj<typeof AboutPage> = {
    args: { lang: 'nl' },
    globals: { lang: 'nl' },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { level: 1, name: 'Over mij' })).toBeVisible();
        await expect(canvas.getByText(cvs.nl.about.lead)).toBeVisible();
    },
};

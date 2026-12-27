import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { AboutPage } from './AboutPage';

const meta: Meta<typeof AboutPage> = {
    title: 'Pages/About',
    component: AboutPage,
    parameters: { layout: 'fullscreen' },
};
export default meta;

export const Default: StoryObj<typeof AboutPage> = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { level: 1, name: cvs.en.about.title })).toBeVisible();
        await expect(canvas.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
            'From',
            'Sport',
            'Board games',
            'Before software',
            'Languages',
        ]);
        await expect(canvas.getByRole('link', { name: 'See which ones I own' })).toBeVisible();
    },
};

export const Dutch: StoryObj<typeof AboutPage> = {
    globals: { lang: 'nl' },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { level: 1, name: cvs.nl.about.title })).toBeVisible();
    },
};

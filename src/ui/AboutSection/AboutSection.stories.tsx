import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { AboutSection } from './AboutSection';

const meta: Meta<typeof AboutSection> = { title: 'Sections/About', component: AboutSection };
export default meta;

export const Default: StoryObj<typeof AboutSection> = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('region', { name: 'About' })).toHaveAttribute('id', 'about');
        await expect(canvas.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
            'From',
            'Before software',
            'Since then',
            'Teaching',
            'Sport',
            'Board games',
            'Languages',
        ]);
        await expect(canvas.getByRole('link', { name: 'See which ones I own (opens in a new tab)' })).toHaveAttribute(
            'href',
            expect.stringContaining('https://boardgamegeek.com/'),
        );
    },
};

export const Dutch: StoryObj<typeof AboutSection> = {
    globals: { lang: 'nl' },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('region', { name: 'Over mij' })).toBeVisible();
    },
};

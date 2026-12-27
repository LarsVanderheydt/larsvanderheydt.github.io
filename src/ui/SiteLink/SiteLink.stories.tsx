import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { SiteLink } from './SiteLink';

const meta: Meta<typeof SiteLink> = {
    title: 'UI/SiteLink',
    component: SiteLink,
    args: { href: 'https://github.com/LarsVanderheydt', children: 'GitHub' },
};
export default meta;

export const AnotherSite: StoryObj<typeof SiteLink> = {
    play: async ({ canvas }) => {
        const link = canvas.getByRole('link', { name: 'GitHub (opens in a new tab)' });
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', 'noopener');
    },
};

export const AnotherSiteAsIcon: StoryObj<typeof SiteLink> = {
    args: { 'aria-label': 'LarsVanderheydt on GitHub', children: <span aria-hidden="true">★</span> },
    play: async ({ canvas }) => {
        await expect(
            canvas.getByRole('link', { name: 'LarsVanderheydt on GitHub (opens in a new tab)' }),
        ).toHaveAttribute('target', '_blank');
    },
};

export const ThisSite: StoryObj<typeof SiteLink> = {
    args: { href: '/cv/', children: 'CV' },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('link', { name: 'CV' })).not.toHaveAttribute('target');
    },
};

export const Dutch: StoryObj<typeof SiteLink> = {
    globals: { lang: 'nl' },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('link', { name: 'GitHub (opent in een nieuw tabblad)' })).toBeVisible();
    },
};

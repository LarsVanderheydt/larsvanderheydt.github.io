import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { SideNav } from './SideNav';

const meta: Meta<typeof SideNav> = {
    title: 'UI/SideNav',
    component: SideNav,
};
export default meta;

export const Default: StoryObj<typeof SideNav> = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '#work');
        await expect(canvas.getByRole('link', { name: 'Skills' })).toHaveAttribute('href', '#skills');
        await expect(canvas.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
            'Experience',
            'Work',
            'Projects',
            'Strengths',
            'Skills',
            'AI',
            'Personal',
        ]);
    },
};

export const OnCompanyPage: StoryObj<typeof SideNav> = {
    args: { page: 'company' },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/cv/#work');
        await expect(canvas.getByRole('link', { name: 'Tripletex' })).toHaveAttribute('aria-current', 'page');
        await expect(canvas.getByRole('link', { name: 'Projects' })).not.toHaveAttribute('aria-current');
    },
};

export const OnProjectPage: StoryObj<typeof SideNav> = {
    args: { page: 'project:ds-pulse' },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/cv/#projects');
        await expect(canvas.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'true');
        await expect(canvas.getByRole('link', { name: 'Work' })).not.toHaveAttribute('aria-current');
        await expect(canvas.getByRole('link', { name: 'Tripletex' })).not.toHaveAttribute('aria-current');
    },
};

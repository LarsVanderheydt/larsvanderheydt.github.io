import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { HomePage } from './HomePage';

const meta: Meta<typeof HomePage> = {
    title: 'Pages/Home',
    component: HomePage,
    parameters: { layout: 'fullscreen' },
};
export default meta;

const headings = (canvasElement: HTMLElement): (string | null)[] =>
    [...canvasElement.querySelectorAll('h2')].map((h) => h.textContent.trim());

export const Default: StoryObj<typeof HomePage> = {
    play: async ({ canvas, canvasElement }) => {
        await expect(canvas.getByRole('heading', { level: 1, name: cvs.en.home.headline })).toBeVisible();
        await expect(headings(canvasElement)).toEqual([
            'Projects',
            'Do and don’t',
            'About',
            'Contact',
            'For agents',
            'Reviewers',
            'Checks',
        ]);
        await expect(canvas.getByRole('region', { name: 'Projects' })).toHaveAttribute('id', 'projects');
        await expect(canvas.getByRole('region', { name: 'About' })).toHaveAttribute('id', 'about');
        await expect(canvas.getByRole('region', { name: 'Contact' })).toHaveAttribute('id', 'contact');
        await expect(canvas.getByRole('link', { name: 'Read my CV' })).toHaveAttribute('href', '/cv/');
        await expect(canvas.getByRole('link', { name: '/llms.txt' })).toHaveAttribute('href', '/llms.txt');
        await expect(canvas.getByRole('link', { name: '/cv.md' })).toHaveAttribute('href', '/cv.md');
    },
};

export const Dutch: StoryObj<typeof HomePage> = {
    globals: { lang: 'nl' },
    play: async ({ canvas, canvasElement }) => {
        await expect(canvas.getByRole('heading', { level: 1, name: cvs.nl.home.headline })).toBeVisible();
        await expect(headings(canvasElement)).toEqual([
            'Projecten',
            'Wel en niet',
            'Over mij',
            'Contact',
            'Voor agents',
            'Reviewers',
            'Checks',
        ]);
    },
};

export const Light: StoryObj<typeof HomePage> = {
    globals: { theme: 'light' },
    play: async ({ canvas }) => {
        await expect(canvas.getByText('Review requested')).toBeVisible();
    },
};

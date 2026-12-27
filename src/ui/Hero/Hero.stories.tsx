import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { Hero } from './Hero';

const cv = cvs.en;

const meta: Meta<typeof Hero> = {
    title: 'UI/Hero',
    component: Hero,
    args: { theme: 'dark', cvPdf: '/cv-en.pdf', otherCvPdf: { href: '/cv-nl.pdf', lang: 'nl' } },
    parameters: { layout: 'fullscreen' },
};
export default meta;

export const Default: StoryObj<typeof Hero> = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { level: 1, name: cv.name })).toBeVisible();
        // SiteHeader is the page's banner.
        await expect(canvas.queryByRole('banner')).toBeNull();
        await expect(canvas.getByRole('region', { name: cv.name })).toBeVisible();
        await expect(canvas.getByText(cv.status.employer)).toBeVisible();
        await expect(canvas.getByRole('link', { name: cv.labels.downloadCv })).toHaveAttribute('href', '/cv-en.pdf');
        await expect(canvas.getByRole('link', { name: cv.labels.otherLanguageCv })).toHaveAttribute('lang', 'nl');
        await expect(canvas.getByText('Ready to merge')).toBeVisible();
        await expect(canvas.getByRole('link', { name: 'Tripletex' })).toHaveAttribute('href', '/tripletex/');
        await expect(canvas.getByRole('link', { name: 'Tripletex' })).not.toHaveAttribute('aria-current');
        await expect(canvas.getByRole('link', { name: cv.email })).toHaveAttribute('href', `mailto:${cv.email}`);
    },
};

export const OnCompanyPage: StoryObj<typeof Hero> = {
    args: { page: 'company' },
    play: async ({ canvas }) => {
        await expect(canvas.queryByText('Ready to merge')).toBeNull();
        await expect(canvas.getByRole('link', { name: 'Tripletex' })).toHaveAttribute('aria-current', 'page');
    },
};

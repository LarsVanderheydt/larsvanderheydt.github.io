import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { Footer } from './Footer';

const cv = cvs.en;

const meta: Meta<typeof Footer> = { title: 'UI/Footer', component: Footer };
export default meta;

export const Default: StoryObj<typeof Footer> = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('link', { name: cv.email })).toHaveAttribute('href', `mailto:${cv.email}`);
        await expect(canvas.getByRole('link', { name: 'LinkedIn (opens in a new tab)' })).toHaveAttribute(
            'href',
            cv.links[0].href,
        );
    },
};

export const WithoutLinks: StoryObj<typeof Footer> = {
    args: { hasLinks: false },
    play: async ({ canvas }) => {
        await expect(canvas.getByText(`${cv.name} · ${cv.location}`)).toBeVisible();
        await expect(canvas.queryByRole('link')).toBeNull();
    },
};

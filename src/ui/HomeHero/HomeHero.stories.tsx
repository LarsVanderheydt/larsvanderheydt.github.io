import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { RichText } from '../RichText/RichText';
import { HomeHero } from './HomeHero';

const { home } = cvs.en;

const meta: Meta<typeof HomeHero> = {
    title: 'UI/HomeHero',
    component: HomeHero,
    args: {
        eyebrow: home.eyebrow,
        headline: home.headline,
        intro: <RichText text={home.intro} />,
        aside: <p>The dialog goes here.</p>,
    },
    parameters: { layout: 'fullscreen' },
};
export default meta;

export const Default: StoryObj<typeof HomeHero> = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { level: 1, name: home.headline })).toBeVisible();
        await expect(canvas.getByRole('region', { name: home.headline })).toHaveTextContent(home.eyebrow);
        await expect(canvas.getByRole('link', { name: 'a design system' })).toBeVisible();
        await expect(canvas.getByText('The dialog goes here.')).toBeVisible();
    },
};

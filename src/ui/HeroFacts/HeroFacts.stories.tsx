import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { HeroFacts } from './HeroFacts';

const cv = cvs.en;

const meta: Meta<typeof HeroFacts> = {
    title: 'UI/HeroFacts',
    component: HeroFacts,
    args: {
        facts: [
            { term: cv.labels.languages, value: cv.languages.join(' · ') },
            { term: cv.labels.contact, value: <a href={`mailto:${cv.email}`}>{cv.email}</a> },
        ],
    },
};
export default meta;

export const Default: StoryObj<typeof HeroFacts> = {
    play: async ({ canvas }) => {
        await expect(canvas.getAllByRole('term').map((t) => t.textContent)).toEqual([
            cv.labels.languages,
            cv.labels.contact,
        ]);
        await expect(canvas.getByRole('link', { name: cv.email })).toHaveAttribute('href', `mailto:${cv.email}`);
    },
};

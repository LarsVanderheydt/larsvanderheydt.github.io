import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import type { Review } from '../../content/cv';
import { checkNames } from '../../content/checks';
import { PrSidebar } from './PrSidebar';

const argsFrom = ({ label, reviewers, checks }: Review) => ({ label, reviewers, checks });

const meta: Meta<typeof PrSidebar> = {
    title: 'UI/PrSidebar',
    component: PrSidebar,
    args: argsFrom(cvs.en.review),
    decorators: [
        (Story) => (
            <div style={{ width: '16rem' }}>
                <Story />
            </div>
        ),
    ],
};
export default meta;

export const Default: StoryObj<typeof PrSidebar> = {
    play: async ({ canvas, canvasElement, userEvent }) => {
        await expect(canvas.getByRole('complementary', { name: 'Reviewers and checks' })).toBeVisible();
        await expect(
            canvas.getByRole('link', { name: 'LarsVanderheydt on GitHub (opens in a new tab)' }),
        ).toHaveAttribute('href', 'https://github.com/LarsVanderheydt');
        await expect(canvas.getByText('Review requested')).toBeVisible();
        await expect(canvas.queryByText('No build, no deploy.')).not.toBeVisible();
        await userEvent.click(canvas.getByText('All checks have passed'));
        await expect(canvas.getByRole('link', { name: 'See the runs on GitHub (opens in a new tab)' })).toBeVisible();
        await expect(
            canvas
                .getAllByRole('listitem')
                .slice(2)
                .map((li) => li.querySelector('strong')?.textContent),
        ).toEqual([...checkNames]);
        // The monogram stands in for a photo; nothing may load one.
        await expect(canvasElement.querySelector('img')).toBeNull();
    },
};

export const Dutch: StoryObj<typeof PrSidebar> = {
    args: argsFrom(cvs.nl.review),
    globals: { lang: 'nl' },
    play: async ({ canvas }) => {
        await expect(canvas.getByText(cvs.nl.review.reviewers.team.state)).toBeVisible();
    },
};

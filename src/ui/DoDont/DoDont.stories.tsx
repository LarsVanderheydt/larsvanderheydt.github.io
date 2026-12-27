import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { DoDont } from './DoDont';

const { doTitle, dos, dontTitle, donts } = cvs.en.home.doDont;

const meta: Meta<typeof DoDont> = {
    title: 'UI/DoDont',
    component: DoDont,
    args: { doTitle, dos, dontTitle, donts },
    // The page puts it under a section title, which its h3s need.
    decorators: [
        (Story) => (
            <>
                <h2>Do and don’t</h2>
                <Story />
            </>
        ),
    ],
};
export default meta;

export const Default: StoryObj<typeof DoDont> = {
    play: async ({ canvas }) => {
        await expect(canvas.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['Do', 'Don’t']);
        await expect(canvas.getAllByRole('listitem')).toHaveLength(6);
        await expect(canvas.getByRole('link', { name: 'read the diff' })).toHaveAttribute(
            'href',
            '/projects/agent-review-pipeline/',
        );
    },
};

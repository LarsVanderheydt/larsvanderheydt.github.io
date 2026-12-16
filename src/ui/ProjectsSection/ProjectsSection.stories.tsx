import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { ProjectsSection } from './ProjectsSection';

const cv = cvs.en;

const meta: Meta<typeof ProjectsSection> = { title: 'Sections/Projects', component: ProjectsSection };
export default meta;

export const Default: StoryObj<typeof ProjectsSection> = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { level: 2, name: 'Projects' })).toBeVisible();
        await expect(canvas.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(
            cv.projects.items.map((p) => p.name),
        );
        await expect(canvas.getByRole('link', { name: 'Read more about text-pulse' })).toHaveAttribute(
            'href',
            '/projects/text-pulse/',
        );
    },
};

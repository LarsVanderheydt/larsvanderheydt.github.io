import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { ProjectList } from './ProjectList';

const projects = cvs.en.projects.items;

const meta: Meta<typeof ProjectList> = { title: 'UI/ProjectList', component: ProjectList, args: { projects } };
export default meta;

export const Default: StoryObj<typeof ProjectList> = {
    play: async ({ canvas }) => {
        await expect(canvas.getAllByRole('link').map((a) => [a.textContent, a.getAttribute('href')])).toEqual(
            projects.map((p) => [p.name, `/projects/${p.id}/`]),
        );
        await expect(canvas.getByText(projects[0].cvLine)).toBeVisible();
    },
};

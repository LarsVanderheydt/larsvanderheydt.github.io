import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { ProjectSummary } from './ProjectSummary';

const [crewUi, dsPulse] = cvs.en.projects.items;

const meta: Meta<typeof ProjectSummary> = { title: 'UI/ProjectSummary', component: ProjectSummary };
export default meta;

export const WithPublicLink: StoryObj<typeof ProjectSummary> = {
    args: { project: crewUi },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { name: '@crew/ui' })).toBeVisible();
        await expect(canvas.getByRole('link', { name: 'Read more about @crew/ui' })).toHaveAttribute(
            'href',
            '/projects/crew-ui/',
        );
        await expect(canvas.getByRole('link', { name: crewUi.link?.label })).toHaveAttribute(
            'href',
            'https://larsvanderheydt.github.io/storybook/',
        );
        await expect(canvas.getAllByRole('img').map((img) => img.getAttribute('alt'))).toEqual([
            crewUi.screenshots[0].alt,
        ]);
        await expect(canvas.queryByRole('figure')?.querySelector('figcaption')).toBeFalsy();
    },
};

export const PrivateCode: StoryObj<typeof ProjectSummary> = {
    args: { project: dsPulse },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('link', { name: 'Read more about ds-pulse' })).toHaveAttribute(
            'href',
            '/projects/ds-pulse/',
        );
        await expect(canvas.getByText('The code is private; the screenshots show demo data.')).toBeVisible();
        await expect(canvas.getAllByRole('link')).toHaveLength(1);
    },
};

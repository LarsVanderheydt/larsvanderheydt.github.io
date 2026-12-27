import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { ProjectSummary } from './ProjectSummary';

const [lsvtUi, dsPulse, , pipeline] = cvs.en.projects.items;

const meta: Meta<typeof ProjectSummary> = { title: 'UI/ProjectSummary', component: ProjectSummary };
export default meta;

export const WithPublicLinks: StoryObj<typeof ProjectSummary> = {
    args: { project: lsvtUi },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { name: '@lsvt/ui' })).toBeVisible();
        await expect(canvas.getByRole('link', { name: 'Read more about @lsvt/ui' })).toHaveAttribute(
            'href',
            '/projects/lsvt-ui/',
        );
        await expect(canvas.getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual([
            '/projects/lsvt-ui/',
            'https://larsvanderheydt.github.io/storybook/',
            'https://github.com/LarsVanderheydt/lsvt-ui',
        ]);
        await expect(canvas.getAllByRole('img').map((img) => img.getAttribute('alt'))).toEqual([
            lsvtUi.screenshots?.[0].alt,
        ]);
        await expect(canvas.getByRole('figure').querySelector('figcaption')).toBeNull();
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

export const WithoutScreenshot: StoryObj<typeof ProjectSummary> = {
    args: { project: pipeline },
    play: async ({ canvas, canvasElement }) => {
        await expect(canvas.getByRole('heading', { name: pipeline.name })).toBeVisible();
        await expect(canvas.queryByRole('img')).toBeNull();
        await expect(canvasElement.querySelector('.project-summary--no-shot')).not.toBeNull();
        await expect(canvas.getByText(pipeline.note ?? '')).toBeVisible();
    },
};

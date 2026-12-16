import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { ProjectPage } from './ProjectPage';

const meta: Meta<typeof ProjectPage> = { title: 'Pages/Project', component: ProjectPage };
export default meta;

export const CrewUi: StoryObj<typeof ProjectPage> = {
    args: { id: 'crew-ui' },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { level: 2, name: '@crew/ui' })).toBeVisible();
        await expect(canvas.getByRole('link', { name: '← Back to the CV' })).toHaveAttribute('href', '/#projects');
        await expect(canvas.getAllByRole('link', { name: 'Browse the components in Storybook' })).toHaveLength(2);
    },
};

export const TextPulse: StoryObj<typeof ProjectPage> = {
    args: { id: 'text-pulse' },
    play: async ({ canvas }) => {
        const more = canvas.getByRole('navigation', { name: 'Other projects' });
        await expect(more).toBeVisible();
        await expect([...more.querySelectorAll('a')].map((a) => a.getAttribute('href'))).toEqual([
            '/projects/crew-ui/',
            '/projects/ds-pulse/',
        ]);
    },
};

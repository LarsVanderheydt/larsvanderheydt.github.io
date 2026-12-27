import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import type { ProjectId } from '../../routing/page';
import { ProjectPage } from './ProjectPage';

const meta: Meta<typeof ProjectPage> = {
    title: 'Pages/Project',
    component: ProjectPage,
    parameters: { layout: 'fullscreen' },
};
export default meta;

export const LsvtUi: StoryObj<typeof ProjectPage> = {
    args: { id: 'lsvt-ui' },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { level: 1, name: '@lsvt/ui' })).toBeVisible();
        await expect(canvas.getByRole('link', { name: '← Back to projects' })).toHaveAttribute('href', '/#projects');
        await expect(
            canvas.getAllByRole('link', { name: 'Browse the components in Storybook (opens in a new tab)' }),
        ).toHaveLength(1);
        await expect(
            canvas.getByRole('link', { name: 'See the package on GitHub (opens in a new tab)' }),
        ).toHaveAttribute('href', 'https://github.com/LarsVanderheydt/lsvt-ui');
    },
};

export const TextPulse: StoryObj<typeof ProjectPage> = {
    args: { id: 'text-pulse' },
    play: async ({ canvas }) => {
        const more = canvas.getByRole('navigation', { name: 'Other projects' });
        await expect(more).toBeVisible();
        await expect([...more.querySelectorAll('a')].map((a) => a.getAttribute('href'))).toEqual([
            '/projects/lsvt-ui/',
            '/projects/ds-pulse/',
            '/projects/agent-review-pipeline/',
        ]);
    },
};

export const AgentReviewPipeline: StoryObj<typeof ProjectPage> = {
    args: { id: 'agent-review-pipeline' },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { level: 1, name: 'Agent review pipeline' })).toBeVisible();
        await expect(canvas.getByRole('list', { name: 'From brief to merge' })).toBeVisible();
        await expect(canvas.queryByRole('img')).toBeNull();
    },
};

// Stands in for Back/Forward, which swap the id on a ProjectPage that stays mounted.
function SwitchProject() {
    const [id, setId] = useState<ProjectId>('text-pulse');
    return (
        <>
            <button type="button" onClick={() => setId('ds-pulse')}>
                Go to ds-pulse
            </button>
            <ProjectPage id={id} />
        </>
    );
}

export const ProjectChangeClosesDialog: StoryObj<typeof ProjectPage> = {
    render: () => <SwitchProject />,
    play: async ({ canvas, userEvent }) => {
        const { screenshots } = cvs.en.projects.items[2];
        if (!screenshots) throw new Error('text-pulse has no screenshots.');
        const [, keys] = screenshots;
        await userEvent.click(canvas.getByRole('link', { name: `Enlarge: ${keys.alt}` }));
        await expect(canvas.getByRole('dialog')).toHaveAttribute('open');
        // The dialog is modal, so the switch happens the way popstate does it: outside the page's own UI.
        canvas.getByRole('button', { name: 'Go to ds-pulse', hidden: true }).click();
        await expect(await canvas.findByRole('heading', { level: 1, name: 'ds-pulse' })).toBeVisible();
        await expect(canvas.queryByRole('dialog')).toBeNull();
        await expect(document.querySelector('dialog[open]')).toBeNull();
    },
};

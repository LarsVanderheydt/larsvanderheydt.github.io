import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';

import { cvs } from '../../content/cv';
import { ProjectShowcase } from './ProjectShowcase';

const projects = cvs.en.projects.items;

const meta: Meta<typeof ProjectShowcase> = {
    title: 'UI/ProjectShowcase',
    component: ProjectShowcase,
    args: { projects },
    // The page puts it under a section title, which its h3s need.
    decorators: [
        (Story) => (
            <>
                <h2>Projects</h2>
                <Story />
            </>
        ),
    ],
};
export default meta;

type Story = StoryObj<typeof ProjectShowcase>;

export const Default: Story = {
    play: async ({ canvas }) => {
        await expect(canvas.getAllByRole('img').map((img) => img.getAttribute('src'))).toEqual([
            '/projects/lsvt-ui-overview.png',
            '/projects/ds-pulse-overview.png',
            '/projects/text-pulse-overview.png',
        ]);
        await expect(canvas.getByRole('link', { name: 'How ds-pulse works' })).toHaveAttribute(
            'href',
            '/projects/ds-pulse/',
        );
        await expect(
            canvas.getByRole('link', { name: 'Browse the components in Storybook (opens in a new tab)' }),
        ).toBeVisible();
        await expect(canvas.getByRole('list', { name: 'From brief to merge' })).toBeVisible();
    },
};

export const EnlargesOneScreenshot: Story = {
    play: async ({ canvas, userEvent }) => {
        const shot = projects[1].screenshots?.[0];
        if (!shot) throw new Error('ds-pulse has no screenshots.');
        const trigger = canvas.getByRole('link', { name: `Enlarge: ${shot.alt}` });
        await userEvent.click(trigger);
        const dialog = canvas.getByRole('dialog', { name: shot.caption });
        await expect(dialog.querySelector('img')).toHaveAttribute('src', shot.src);
        await expect(canvas.queryByRole('button', { name: /Next/ })).toBeNull();

        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
        await expect(trigger).toHaveFocus();
    },
};

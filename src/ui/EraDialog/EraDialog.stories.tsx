import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import type { Cv } from '../../content/cv';
import { EraDialog } from './EraDialog';

const argsFrom = ({ name, home }: Cv) => ({
    eras: home.eras,
    title: name,
    question: home.dialog.question,
    primary: { href: '/cv/', label: home.dialog.cv },
    secondary: { href: '#projects', label: home.dialog.projects },
    legend: home.dialog.legend,
    closeLabel: home.dialog.close,
});

const { eras, dialog } = cvs.en.home;

// The accessibility check runs after the play function and must not measure colours halfway through a restyle.
const settled = async (element: HTMLElement): Promise<void> => {
    await Promise.all(element.getAnimations({ subtree: true }).map((animation) => animation.finished));
};

const meta: Meta<typeof EraDialog> = {
    title: 'UI/EraDialog',
    component: EraDialog,
    args: argsFrom(cvs.en),
    decorators: [
        (Story) => (
            <div style={{ maxWidth: '34rem' }}>
                <Story />
            </div>
        ),
    ],
};
export default meta;

type Story = StoryObj<typeof EraDialog>;

export const Tokens: Story = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('radio', { name: 'Tokens' })).toBeChecked();
        await expect(canvas.getByText(eras.tokens.caption)).toBeVisible();
        await expect(canvas.getByText(eras.bevel.caption)).not.toBeVisible();
        await expect(canvas.queryByRole('button', { name: dialog.close })).toBeNull();
        const group = canvas.getByRole('group', { name: cvs.en.name });
        await expect(group).toContainElement(canvas.getByRole('link', { name: dialog.cv }));
        await expect(canvas.getByRole('link', { name: dialog.cv })).toHaveAttribute('href', '/cv/');
        await expect(canvas.getByRole('link', { name: dialog.projects })).toHaveAttribute('href', '#projects');
    },
};

export const Bevelled: Story = {
    play: async ({ canvas, canvasElement, userEvent }) => {
        await userEvent.click(canvas.getByRole('radio', { name: 'Bevelled' }));
        await expect(canvas.getAllByText(eras.bevel.caption)[0]).toBeVisible();
        await expect(canvas.getByRole('button', { name: dialog.close })).toBeVisible();
        await settled(canvasElement);
    },
};

export const Glossy: Story = {
    play: async ({ canvas, canvasElement, userEvent }) => {
        await userEvent.click(canvas.getByRole('radio', { name: 'Glossy' }));
        await expect(canvas.getAllByText(eras.gloss.caption)[0]).toBeVisible();
        await settled(canvasElement);
    },
};

export const Flat: Story = {
    play: async ({ canvas, canvasElement, userEvent }) => {
        await userEvent.click(canvas.getByRole('radio', { name: 'Flat' }));
        await expect(canvas.getAllByText(eras.flat.caption)[0]).toBeVisible();
        await settled(canvasElement);
    },
};

export const KeepsItsSize: Story = {
    play: async ({ canvas, canvasElement, userEvent }) => {
        const { height } = canvasElement.getBoundingClientRect();
        await userEvent.click(canvas.getByRole('radio', { name: 'Bevelled' }));
        await settled(canvasElement);
        await expect(canvasElement.getBoundingClientRect().height).toBe(height);
        await userEvent.click(canvas.getByRole('radio', { name: 'Flat' }));
        await settled(canvasElement);
        await expect(canvasElement.getBoundingClientRect().height).toBe(height);
    },
};

export const ArrowKeysAnnounceTheLook: Story = {
    play: async ({ canvas, canvasElement, userEvent }) => {
        canvas.getByRole('radio', { name: 'Tokens' }).focus();
        await userEvent.keyboard('{ArrowLeft}');
        await expect(canvas.getByRole('radio', { name: 'Flat' })).toBeChecked();
        await expect(canvas.getByRole('radio', { name: 'Flat' })).toHaveFocus();
        await expect(canvasElement.querySelector('[aria-live]')).toHaveTextContent(eras.flat.caption);
        await settled(canvasElement);
    },
};

export const CloseReturnsToTokens: Story = {
    play: async ({ canvas, canvasElement, userEvent }) => {
        await userEvent.click(canvas.getByRole('radio', { name: 'Bevelled' }));
        await userEvent.click(canvas.getByRole('button', { name: dialog.close }));
        await expect(canvas.getByRole('radio', { name: 'Tokens' })).toBeChecked();
        await expect(canvas.getByRole('radio', { name: 'Tokens' })).toHaveFocus();
        await expect(canvasElement.querySelector('[aria-live]')).toHaveTextContent(eras.tokens.caption);
        await settled(canvasElement);
    },
};

export const Dutch: Story = {
    args: argsFrom(cvs.nl),
    globals: { lang: 'nl' },
    play: async ({ canvas }) => {
        await expect(canvas.getAllByRole('radio')).toHaveLength(4);
        await expect(canvas.getByRole('link', { name: cvs.nl.home.dialog.cv })).toBeVisible();
    },
};

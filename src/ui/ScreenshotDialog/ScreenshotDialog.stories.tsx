import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, waitFor } from 'storybook/test';

import { cvs } from '../../content/cv';
import { ScreenshotDialog } from './ScreenshotDialog';

const dsPulse = cvs.en.projects.items[1];
const shots = dsPulse.screenshots;
if (!shots) throw new Error('ds-pulse has no screenshots.');
const [first, , last] = shots;

const meta: Meta<typeof ScreenshotDialog> = {
    title: 'UI/ScreenshotDialog',
    component: ScreenshotDialog,
    args: { shots, index: 0, onIndexChange: fn(), onClose: fn() },
};
export default meta;

export const Open: StoryObj<typeof ScreenshotDialog> = {
    play: async ({ canvas }) => {
        const dialog = canvas.getByRole('dialog', { name: first.caption });
        await expect(dialog).toHaveAttribute('open');
        await expect(dialog.querySelector('img')).toHaveAttribute('src', first.src);
        await expect(dialog.querySelector('img')).toHaveAttribute('alt', first.alt);
        // waitFor: the dialog fades in from opacity 0.
        await waitFor(() => expect(canvas.getByText(first.caption ?? '')).toBeVisible());
        await expect(canvas.getByRole('button', { name: 'Close' })).toHaveFocus();
    },
};

export const Closed: StoryObj<typeof ScreenshotDialog> = {
    args: { index: null },
    play: async ({ canvas }) => {
        await expect(canvas.queryByRole('dialog')).toBeNull();
    },
};

export const StepsAndWraps: StoryObj<typeof ScreenshotDialog> = {
    play: async ({ canvas, userEvent, args }) => {
        await userEvent.click(canvas.getByRole('button', { name: /Next/ }));
        await expect(args.onIndexChange).toHaveBeenLastCalledWith(1);
        await userEvent.keyboard('{ArrowLeft}');
        await expect(args.onIndexChange).toHaveBeenLastCalledWith(shots.indexOf(last));
    },
};

export const ClosesOnEscape: StoryObj<typeof ScreenshotDialog> = {
    play: async ({ canvas, userEvent, args }) => {
        const dialog = canvas.getByRole('dialog');
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(args.onClose).toHaveBeenCalledOnce());
        await expect(dialog).not.toHaveAttribute('open');
    },
};

export const ClosesOnCloseButton: StoryObj<typeof ScreenshotDialog> = {
    play: async ({ canvas, userEvent, args }) => {
        const dialog = canvas.getByRole('dialog');
        await userEvent.click(canvas.getByRole('button', { name: 'Close' }));
        await waitFor(() => expect(args.onClose).toHaveBeenCalledOnce());
        await expect(dialog).not.toHaveAttribute('open');
    },
};

export const StaysOpenOnDoubleClickSecondClick: StoryObj<typeof ScreenshotDialog> = {
    play: async ({ canvas, args }) => {
        const dialog = canvas.getByRole('dialog');
        // The second click of the double click that opened it lands on the backdrop.
        dialog.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 2 }));
        await expect(dialog).toHaveAttribute('open');
        await expect(args.onClose).not.toHaveBeenCalled();
    },
};

export const ClosesOnBackdrop: StoryObj<typeof ScreenshotDialog> = {
    play: async ({ canvas, userEvent, args }) => {
        const dialog = canvas.getByRole('dialog');
        await userEvent.pointer({ keys: '[MouseLeft]', target: dialog, coords: { clientX: 5, clientY: 5 } });
        await waitFor(() => expect(args.onClose).toHaveBeenCalledOnce());
        await expect(dialog).not.toHaveAttribute('open');
    },
};

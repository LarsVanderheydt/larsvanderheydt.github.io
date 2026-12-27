import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, spyOn } from 'storybook/test';

import { cvs } from '../../content/cv';
import { CopyField } from './CopyField';

const { email, home } = cvs.en;

const meta: Meta<typeof CopyField> = {
    title: 'UI/CopyField',
    component: CopyField,
    args: { value: email, href: `mailto:${email}`, labels: home.contact },
};
export default meta;

type Story = StoryObj<typeof CopyField>;

export const Default: Story = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('link', { name: email })).toHaveAttribute('href', `mailto:${email}`);
        await expect(canvas.getByRole('button', { name: 'Copy email' })).toBeVisible();
    },
};

export const Copied: Story = {
    play: async ({ canvas, userEvent }) => {
        const write = spyOn(navigator.clipboard, 'writeText').mockResolvedValue();
        await userEvent.click(canvas.getByRole('button', { name: 'Copy email' }));
        await expect(await canvas.findByRole('button', { name: 'Copied' })).toHaveFocus();
        await expect(write).toHaveBeenCalledWith(email);
        await expect(await canvas.findByRole('button', { name: 'Copy email' }, { timeout: 4000 })).toBeVisible();
    },
};

export const CopyFailed: Story = {
    play: async ({ canvas, userEvent }) => {
        spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'));
        await userEvent.click(canvas.getByRole('button', { name: 'Copy email' }));
        await expect(await canvas.findByRole('button', { name: 'Copy failed, select the address' })).toBeVisible();
        await expect(await canvas.findByRole('button', { name: 'Copy email' }, { timeout: 4000 })).toBeVisible();
    },
};

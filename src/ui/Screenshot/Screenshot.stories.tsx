import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { Screenshot } from './Screenshot';

const [project] = cvs.en.projects.items;

const meta: Meta<typeof Screenshot> = {
    title: 'UI/Screenshot',
    component: Screenshot,
    args: project.screenshot,
};
export default meta;

export const Placeholder: StoryObj<typeof Screenshot> = {
    args: { src: undefined },
    play: async ({ canvas }) => {
        await expect(canvas.getByText(project.screenshot.placeholder)).toBeVisible();
        await expect(canvas.queryByRole('img')).toBeNull();
    },
};

export const Small: StoryObj<typeof Screenshot> = {
    args: { size: 'small', caption: undefined },
    play: async ({ canvasElement }) => {
        await expect(canvasElement.querySelector('.screenshot--small')).not.toBeNull();
        await expect(canvasElement.querySelector('figcaption')).toBeNull();
    },
};

export const WithImage: StoryObj<typeof Screenshot> = {
    args: { src: '/favicon.svg' },
    play: async ({ canvas }) => {
        const image = canvas.getByRole('img', { name: project.screenshot.alt });
        await expect(image).toHaveAttribute('width', '1600');
        await expect(image).toHaveAttribute('height', '1000');
    },
};

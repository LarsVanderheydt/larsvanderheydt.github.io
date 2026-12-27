import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { RichText } from './RichText';

const meta: Meta<typeof RichText> = {
    title: 'UI/RichText',
    component: RichText,
    args: { text: ['On the side I build ', { text: 'a design system', href: '/projects/lsvt-ui/' }, ' and tools.'] },
};
export default meta;

export const WithLink: StoryObj<typeof RichText> = {
    play: async ({ canvas, canvasElement }) => {
        await expect(canvasElement).toHaveTextContent('On the side I build a design system and tools.');
        await expect(canvas.getByRole('link', { name: 'a design system' })).toHaveAttribute(
            'href',
            '/projects/lsvt-ui/',
        );
    },
};

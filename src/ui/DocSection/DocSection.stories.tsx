import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { DocSection } from './DocSection';

const meta: Meta<typeof DocSection> = {
    title: 'UI/DocSection',
    component: DocSection,
    args: { id: 'contact', title: 'Contact', children: <p>The content.</p> },
};
export default meta;

export const Default: StoryObj<typeof DocSection> = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('region', { name: 'Contact' })).toHaveAttribute('id', 'contact');
        await expect(canvas.getByRole('heading', { level: 2, name: 'Contact' })).toBeVisible();
    },
};

export const WithLead: StoryObj<typeof DocSection> = {
    args: { lead: 'One line that says where this comes from.' },
    play: async ({ canvas }) => {
        await expect(canvas.getByText('One line that says where this comes from.')).toBeVisible();
    },
};

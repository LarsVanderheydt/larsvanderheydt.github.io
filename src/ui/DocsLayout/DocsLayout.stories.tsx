import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { DocsLayout } from './DocsLayout';

const meta: Meta<typeof DocsLayout> = {
    title: 'UI/DocsLayout',
    component: DocsLayout,
    args: { children: <p>Main column</p>, aside: <aside aria-label="Sidebar">Sidebar</aside> },
    parameters: { layout: 'fullscreen' },
};
export default meta;

export const Default: StoryObj<typeof DocsLayout> = {
    play: async ({ canvas }) => {
        const main = canvas.getByText('Main column');
        const aside = canvas.getByRole('complementary', { name: 'Sidebar' });
        await expect(main).toBeVisible();
        await expect(aside).toBeVisible();
        await expect(main.compareDocumentPosition(aside)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    },
};

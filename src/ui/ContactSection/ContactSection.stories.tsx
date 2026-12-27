import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { ContactSection } from './ContactSection';

const { email } = cvs.en;

const meta: Meta<typeof ContactSection> = { title: 'Sections/Contact', component: ContactSection };
export default meta;

export const Default: StoryObj<typeof ContactSection> = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('region', { name: 'Contact' })).toHaveAttribute('id', 'contact');
        await expect(canvas.getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual([
            `mailto:${email}`,
            'https://github.com/LarsVanderheydt',
            'https://www.linkedin.com/in/lars-vanderheydt/',
        ]);
        await expect(canvas.getByRole('button', { name: 'Copy email' })).toBeVisible();
    },
};

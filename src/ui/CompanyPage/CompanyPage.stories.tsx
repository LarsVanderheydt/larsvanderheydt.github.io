import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { CompanyPage } from './CompanyPage';

const cv = cvs.en;

const meta: Meta<typeof CompanyPage> = { title: 'Pages/Company', component: CompanyPage };
export default meta;

export const Default: StoryObj<typeof CompanyPage> = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { name: cv.company.title })).toBeVisible();
        await expect(canvas.getByText(cv.company.stats[0].value)).toBeVisible();
        await expect(canvas.getByRole('link', { name: `← ${cv.company.back}` })).toHaveAttribute('href', '/cv/');
    },
};

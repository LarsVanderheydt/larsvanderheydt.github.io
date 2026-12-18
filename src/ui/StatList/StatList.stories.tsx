import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { StatList } from './StatList';

const cv = cvs.en;

const meta: Meta<typeof StatList> = {
    title: 'UI/StatList',
    component: StatList,
    args: { stats: cv.company.stats },
};
export default meta;

export const Default: StoryObj<typeof StatList> = {
    play: async ({ canvas }) => {
        const [first] = cv.company.stats;
        await expect(canvas.getAllByRole('term')).toHaveLength(cv.company.stats.length);
        await expect(canvas.getByText(first.label)).toBeVisible();
        await expect(canvas.getByText(first.value)).toBeVisible();
    },
};

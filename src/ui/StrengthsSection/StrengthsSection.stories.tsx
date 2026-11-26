import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { StrengthsSection } from './StrengthsSection';

const cv = cvs.en;

const meta: Meta<typeof StrengthsSection> = { title: 'Sections/Strengths', component: StrengthsSection };
export default meta;

export const Default: StoryObj<typeof StrengthsSection> = {
    play: async ({ canvas }) => {
        await expect(canvas.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(
            cv.strengths.map((s) => s.title),
        );
        await expect(canvas.getByText(cv.strengths[0].proof)).toBeVisible();
    },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import { SkillsSection } from './SkillsSection';

const cv = cvs.en;

const meta: Meta<typeof SkillsSection> = { title: 'Sections/Skills', component: SkillsSection };
export default meta;

export const Default: StoryObj<typeof SkillsSection> = {
    play: async ({ canvas }) => {
        await expect(canvas.getAllByRole('term').map((t) => t.textContent)).toEqual([
            ...cv.skills.map((s) => s.group),
            cv.labels.languages,
            cv.labels.education,
        ]);
        await expect(canvas.getByText(/^TypeScript · React · Angular \(before\)/)).toBeVisible();
        await expect(canvas.getByText(cv.languages.join(' · '))).toBeVisible();
    },
};

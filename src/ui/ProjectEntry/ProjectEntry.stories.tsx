import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';

import { cvs } from '../../content/cv';
import { ProjectEntry } from './ProjectEntry';

const [crewUi, dsPulse, textPulse, pipeline] = cvs.en.projects.items;
const { screenshots: crewUiShots } = crewUi;
const { screenshots: dsPulseShots } = dsPulse;
const { screenshots: textPulseShots } = textPulse;
if (!crewUiShots || !dsPulseShots || !textPulseShots) throw new Error('A screenshot project has no screenshots.');
const pipelineFlow = pipeline.flow;

const meta: Meta<typeof ProjectEntry> = { title: 'UI/ProjectEntry', component: ProjectEntry };
export default meta;

export const WithoutNote: StoryObj<typeof ProjectEntry> = {
    args: { project: crewUi },
    play: async ({ canvas }) => {
        await expect(canvas.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
            'Why I built it',
            'How it works',
        ]);
        await expect(canvas.getAllByRole('term').map((t) => t.textContent)).toEqual([
            ...(crewUi.fact ? [crewUi.fact.label] : []),
            ...crewUi.how.map((p) => p.title),
        ]);
        await expect(canvas.getByRole('list', { name: 'Built with' })).toBeVisible();
        // The only links are the screenshots' full-size links.
        await expect(canvas.getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual(
            crewUiShots.map((shot) => shot.src),
        );
    },
};

export const PrivateCode: StoryObj<typeof ProjectEntry> = {
    args: { project: textPulse },
    play: async ({ canvas }) => {
        await expect(canvas.getByText(textPulse.note ?? '')).toBeVisible();
        await expect(canvas.getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual(
            textPulseShots.map((shot) => shot.src),
        );
        await expect(canvas.getByText(textPulseShots[1]?.caption ?? '')).toBeVisible();
    },
};

export const SeveralScreenshots: StoryObj<typeof ProjectEntry> = {
    args: { project: dsPulse },
    play: async ({ canvas }) => {
        await expect(canvas.getAllByRole('img').map((img) => img.getAttribute('alt'))).toEqual(
            dsPulseShots.map((shot) => shot.alt),
        );
        await expect(
            canvas.getAllByRole('link').map((a) => [a.getAttribute('href'), a.getAttribute('aria-label')]),
        ).toEqual(dsPulseShots.map((shot) => [shot.src, `Enlarge: ${shot.alt}`]));
        await expect(canvas.getAllByRole('figure').map((f) => f.querySelector('figcaption')?.textContent)).toEqual(
            dsPulseShots.map((shot) => shot.caption),
        );
    },
};

export const EnlargeInDialog: StoryObj<typeof ProjectEntry> = {
    args: { project: dsPulse },
    play: async ({ canvas, userEvent }) => {
        const [, second, third] = dsPulseShots;
        const trigger = canvas.getByRole('link', { name: `Enlarge: ${second.alt}` });
        await userEvent.click(trigger);
        const dialog = canvas.getByRole('dialog', { name: second.caption });
        await expect(dialog).toHaveAttribute('open');
        await expect(dialog.querySelector('img')).toHaveAttribute('src', second.src);

        await userEvent.click(canvas.getByRole('button', { name: /Next/ }));
        // waitFor: the dialog fades in from opacity 0.
        await waitFor(() => expect(canvas.getByRole('dialog', { name: third.caption })).toBeVisible());

        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
        await expect(trigger).toHaveFocus();
    },
};

export const FlowWithoutScreenshots: StoryObj<typeof ProjectEntry> = {
    args: { project: pipeline },
    play: async ({ canvas }) => {
        await expect(pipelineFlow).toBeDefined();
        await expect(canvas.getByRole('list', { name: pipelineFlow?.title })).toBeVisible();
        await expect(canvas.queryByRole('img')).toBeNull();
        await expect(canvas.queryByRole('link')).toBeNull();
        await expect(canvas.getByText(pipeline.note ?? '')).toBeVisible();
        // The flow comes first, ahead of the why and how columns.
        const flow = canvas.getByRole('figure');
        const why = canvas.getByRole('heading', { level: 3, name: 'Why I built it' });
        await expect(flow.compareDocumentPosition(why) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { cvs } from '../../content/cv';
import type { Flow } from '../../content/cv';
import { FlowDiagram } from './FlowDiagram';

const flow: Flow | undefined = cvs.en.projects.items.find((p) => p.id === 'agent-review-pipeline')?.flow;
if (!flow) throw new Error('The Agent review pipeline project has no flow.');

const meta: Meta<typeof FlowDiagram> = { title: 'UI/FlowDiagram', component: FlowDiagram, args: flow };
export default meta;

export const Default: StoryObj<typeof FlowDiagram> = {
    play: async ({ canvas }) => {
        const list = canvas.getByRole('list', { name: flow.title });
        await expect(list).toBeVisible();
        await expect(canvas.getAllByRole('listitem')).toHaveLength(flow.steps.length);
        // The owner is a word on every step, so the dot's colour and shape are never the only cue.
        await expect(canvas.getAllByRole('listitem').map((li) => li.firstElementChild?.textContent)).toEqual(
            flow.steps.map((step) => step.ownerLabel),
        );
        await expect(canvas.getByText(flow.loop?.text ?? '')).toBeVisible();
        await expect(canvas.getByText(flow.caption)).toBeVisible();
    },
};

export const WithoutLoop: StoryObj<typeof FlowDiagram> = {
    args: { loop: undefined },
    play: async ({ canvas, canvasElement }) => {
        await expect(canvas.getAllByRole('listitem')).toHaveLength(flow.steps.length);
        await expect(canvasElement.querySelector('.flow__loop')).toBeNull();
        await expect(canvas.queryByText(flow.loop?.text ?? '')).toBeNull();
    },
};

export const DecorativeMarks: StoryObj<typeof FlowDiagram> = {
    play: async ({ canvasElement }) => {
        const marks = [...canvasElement.querySelectorAll('.flow__mark, .flow__loop-line')];
        await expect(marks).toHaveLength(flow.steps.length + 1);
        await expect(marks.filter((mark) => mark.getAttribute('aria-hidden') !== 'true')).toEqual([]);
    },
};

const overflowing = (root: HTMLElement): string[] =>
    [...root.querySelectorAll<HTMLElement>('.flow__step')]
        .filter((step) => step.scrollWidth > step.clientWidth)
        .map((step) => step.textContent ?? '');

// 41.5rem is the flow's width in a 1024 px window; it sat between the old viewport breakpoint and the width six columns need.
export const MidWidth: StoryObj<typeof FlowDiagram> = {
    decorators: [
        (Story) => (
            <div style={{ width: '41.5rem' }}>
                <Story />
            </div>
        ),
    ],
    play: async ({ canvasElement }) => {
        await expect(overflowing(canvasElement)).toEqual([]);
    },
};

export const FullWidth: StoryObj<typeof FlowDiagram> = {
    decorators: [
        (Story) => (
            <div style={{ width: '52rem' }}>
                <Story />
            </div>
        ),
    ],
    play: async ({ canvasElement }) => {
        await expect(overflowing(canvasElement)).toEqual([]);
    },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';

import { App } from './App';
import { cvs } from './content/cv';
import { langStorageKey } from './i18n/lang';

// Shows the app at an address of the site, and puts Storybook's own address back afterwards.
// Stories share one localStorage: a language left there would decide what a story without ?lang= opens in.
const at = (address: string) => () => {
    const { href } = location;
    localStorage.removeItem(langStorageKey);
    history.replaceState(null, '', address);
    return () => {
        localStorage.removeItem(langStorageKey);
        history.replaceState(null, '', href);
    };
};

const address = (): string => location.pathname + location.search + location.hash;

const meta: Meta<typeof App> = {
    title: 'Page',
    component: App,
    parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj<typeof App>;

export const Home: Story = {
    beforeEach: at('/'),
    play: async ({ canvas, userEvent }) => {
        await expect(canvas.getByRole('heading', { level: 1, name: cvs.en.home.headline })).toBeVisible();
        await expect(canvas.getAllByRole('banner')).toHaveLength(1);
        await expect(canvas.queryByRole('navigation', { name: 'Sections' })).toBeNull();
        await expect(document.title).toBe(cvs.en.home.meta.title);

        const before = document.documentElement.dataset.theme;
        await userEvent.click(canvas.getByRole('button', { name: /^(Dark|Light) mode$/ }));
        await expect(document.documentElement.dataset.theme).not.toBe(before);
        await expect(
            canvas.getByRole('button', { name: before === 'dark' ? 'Dark mode' : 'Light mode' }),
        ).toBeVisible();

        await userEvent.click(canvas.getByRole('button', { name: 'Nederlands' }));
        await expect(canvas.getByRole('heading', { level: 1, name: cvs.nl.home.headline })).toBeVisible();
        await expect(document.documentElement.lang).toBe('nl');
        await expect(address()).toBe('/?lang=nl');

        // A link to the open page keeps the language.
        await userEvent.click(canvas.getByRole('link', { name: cvs.nl.name }));
        await expect(address()).toBe('/?lang=nl');
        await expect(within(canvas.getByRole('banner')).getByRole('link', { name: 'Projecten' })).toHaveAttribute(
            'href',
            '#projects',
        );

        await userEvent.click(canvas.getByRole('button', { name: 'English' }));
        await expect(canvas.getByRole('heading', { level: 1, name: cvs.en.home.headline })).toBeVisible();
    },
};

export const OpensAboutFromAnAddress: Story = {
    beforeEach: at('/?lang=en#about'),
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { level: 1, name: cvs.en.home.headline })).toBeInTheDocument();
        const about = canvas.getByRole('region', { name: cvs.en.labels.about });
        await waitFor(() => expect(Math.abs(about.getBoundingClientRect().top)).toBeLessThan(50));
        await expect(address()).toBe('/?lang=en#about');
    },
};

export const OpensAboutFromAnotherPage: Story = {
    beforeEach: at('/cv/?lang=nl'),
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('link', { name: cvs.nl.labels.about }));
        const about = await canvas.findByRole('region', { name: cvs.nl.labels.about });
        await waitFor(() => expect(Math.abs(about.getBoundingClientRect().top)).toBeLessThan(50));
        await expect(address()).toBe('/?lang=nl#about');
    },
};

export const Cv: Story = {
    beforeEach: at('/cv/?lang=en'),
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('main')).toBeVisible();
        await expect(canvas.getByRole('navigation', { name: 'Sections' })).toBeVisible();
        await expect(canvas.getByRole('heading', { name: 'Selected work' })).toBeVisible();
        await expect(canvas.getByRole('link', { name: 'Download CV (PDF)' })).toHaveAttribute(
            'href',
            '/lars-vanderheydt-cv.pdf',
        );
    },
};

export const WalksBetweenPages: Story = {
    beforeEach: at('/?lang=en'),
    play: async ({ canvas, userEvent }) => {
        const [project] = cvs.en.projects.items;
        await userEvent.click(canvas.getByRole('link', { name: project.name }));
        await expect(await canvas.findByRole('heading', { level: 2, name: project.name })).toBeVisible();
        await expect(address()).toBe('/projects/lsvt-ui/?lang=en');

        await userEvent.click(canvas.getByRole('link', { name: '← Back to projects' }));
        await expect(await canvas.findByRole('heading', { level: 1, name: cvs.en.home.headline })).toBeInTheDocument();
        await expect(address()).toBe('/?lang=en#projects');

        await userEvent.click(canvas.getByRole('link', { name: 'CV' }));
        await expect(await canvas.findByRole('heading', { name: 'Selected work' })).toBeInTheDocument();
        await waitFor(() => expect(scrollY).toBe(0));

        history.back();
        await expect(await canvas.findByRole('heading', { level: 1, name: cvs.en.home.headline })).toBeInTheDocument();
        await expect(address()).toBe('/?lang=en#projects');
    },
};

export const ReturnsToTheLastPosition: Story = {
    beforeEach: at('/?lang=en'),
    play: async ({ canvas, userEvent }) => {
        const home = { level: 1, name: cvs.en.home.headline } as const;
        const cv = { level: 2, name: cvs.en.sections.work.title } as const;
        await canvas.findByRole('heading', home);
        scrollTo({ top: 400, behavior: 'instant' });
        await userEvent.click(within(canvas.getByRole('banner')).getByRole('link', { name: cvs.en.labels.cv }));
        await canvas.findByRole('heading', cv);

        history.back();
        await canvas.findByRole('heading', home);
        await waitFor(() => expect(Math.abs(scrollY - 400)).toBeLessThan(10));

        scrollTo({ top: 100, behavior: 'instant' });
        history.forward();
        await canvas.findByRole('heading', cv);
        history.back();
        await canvas.findByRole('heading', home);
        await waitFor(() => expect(Math.abs(scrollY - 100)).toBeLessThan(10));
    },
};

export const KeepsTheChosenLanguage: Story = {
    beforeEach: at('/?lang=nl'),
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(within(canvas.getByRole('banner')).getByRole('link', { name: cvs.nl.labels.cv }));
        await canvas.findByRole('heading', { level: 2, name: cvs.nl.sections.work.title });
        await userEvent.click(canvas.getByRole('button', { name: 'English' }));
        await expect(address()).toBe('/cv/?lang=en');

        history.back();
        await expect(await canvas.findByRole('heading', { level: 1, name: cvs.en.home.headline })).toBeInTheDocument();
        await expect(address()).toBe('/?lang=en');

        await userEvent.click(canvas.getByRole('button', { name: 'Nederlands' }));
        history.forward();
        await expect(
            await canvas.findByRole('heading', { level: 2, name: cvs.nl.sections.work.title }),
        ).toBeInTheDocument();
        await expect(address()).toBe('/cv/?lang=nl');
    },
};

export const ForwardsAnOldSectionLink: Story = {
    beforeEach: at('/?lang=en'),
    play: async ({ canvas }) => {
        location.hash = '#skills';
        await expect(await canvas.findByRole('region', { name: cvs.en.sections.skills.title })).toBeInTheDocument();
        await expect(address()).toBe('/cv/?lang=en#skills');
    },
};

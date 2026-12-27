import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor, within } from 'storybook/test';

import { App } from './App';
import { cvs } from './content/cv';
import { pageMeta } from './content/pageMeta';
import { langStorageKey } from './i18n/lang';
import { pagePaths } from './routing/page';
import type { Page } from './routing/page';
import { isOtherSite } from './routing/siteLink';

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

// Opens a page the way Back does, and waits until it is the one on screen.
const walkTo = async (page: Page): Promise<void> => {
    history.pushState(null, '', `${pagePaths[page]}?lang=en`);
    dispatchEvent(new PopStateEvent('popstate'));
    await waitFor(() => expect(document.title).toBe(pageMeta(cvs.en, page).title));
};

const linksOn = async (canvasElement: HTMLElement, page: Page) => {
    await walkTo(page);
    return [...canvasElement.querySelectorAll('a')].map((link) => {
        const href = link.getAttribute('href') ?? '';
        const name = link.ariaLabel ?? link.textContent;
        return {
            page,
            href,
            isOther: isOtherSite(href),
            opensNewTab: link.target === '_blank',
            saysSo: name.endsWith(`(${cvs.en.labels.newTab})`),
        };
    });
};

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

        await userEvent.click(canvas.getByRole('button', { name: 'English' }));
        await expect(canvas.getByRole('heading', { level: 1, name: cvs.en.home.headline })).toBeVisible();
    },
};

export const About: Story = {
    beforeEach: at('/about/?lang=en'),
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('heading', { level: 1, name: cvs.en.labels.about })).toBeVisible();
        await expect(document.title).toBe(cvs.en.about.meta.title);
    },
};

export const OpensAboutFromAnotherPage: Story = {
    beforeEach: at('/cv/?lang=nl'),
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('link', { name: cvs.nl.labels.about }));
        await expect(await canvas.findByRole('heading', { level: 1, name: cvs.nl.labels.about })).toBeInTheDocument();
        await expect(address()).toBe('/about/?lang=nl');
        await waitFor(() => expect(scrollY).toBe(0));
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
        await userEvent.click(canvas.getByRole('link', { name: project.home.link }));
        await expect(await canvas.findByRole('heading', { level: 1, name: project.name })).toBeVisible();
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

// Home is shorter than the position to go back to, so the browser cannot have kept it by itself.
export const ReturnsFurtherDownThanHomeIsTall: Story = {
    beforeEach: at('/?lang=en'),
    decorators: [
        (Story) => (
            <>
                {/* As with every part of the CV opened, in any width the tests run in. */}
                <style>{'#experience { min-height: 10000px }'}</style>
                <Story />
            </>
        ),
    ],
    play: async ({ canvas, userEvent }) => {
        const home = { level: 1, name: cvs.en.home.headline } as const;
        const cv = { level: 2, name: cvs.en.sections.work.title } as const;
        const header = within(canvas.getByRole('banner'));
        await canvas.findByRole('heading', home);
        const homeHeight = document.documentElement.scrollHeight;

        await userEvent.click(header.getByRole('link', { name: cvs.en.labels.cv }));
        await canvas.findByRole('heading', cv);
        await waitFor(() => expect(scrollY).toBe(0));
        const left = homeHeight + 200;
        scrollTo({ top: left, behavior: 'instant' });
        await expect(Math.abs(scrollY - left)).toBeLessThan(2);

        // Not userEvent, which would first scroll the header into view.
        header.getByRole('link', { name: cvs.en.labels.home }).click();
        await canvas.findByRole('heading', home);
        await waitFor(() => expect(scrollY).toBe(0));

        history.back();
        await canvas.findByRole('heading', cv);
        await waitFor(() => expect(Math.abs(scrollY - left)).toBeLessThan(10));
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

export const ForwardsASectionThatMovedWithinTheCv: Story = {
    beforeEach: at('/cv/?lang=en'),
    play: async ({ canvas }) => {
        await canvas.findByRole('region', { name: cvs.en.sections.skills.title });
        location.hash = '#ai';
        const skills = canvas.getByRole('region', { name: cvs.en.sections.skills.title });
        await waitFor(() => expect(address()).toBe('/cv/?lang=en#skills'));
        await waitFor(() => expect(skills.getBoundingClientRect().top).toBeLessThan(innerHeight));
        await expect(scrollY).toBeGreaterThan(0);
    },
};

export const ForwardsAnOldPersonalLinkToAbout: Story = {
    beforeEach: at('/?lang=nl'),
    play: async ({ canvas }) => {
        location.hash = '#personal';
        await expect(await canvas.findByRole('heading', { level: 1, name: cvs.nl.labels.about })).toBeInTheDocument();
        await expect(address()).toBe('/about/?lang=nl');
    },
};

export const OpensOnlyOtherSitesInANewTab: Story = {
    beforeEach: at('/?lang=en'),
    play: async ({ canvasElement }) => {
        const pages = Object.keys(pagePaths) as Page[];
        const links = await pages.reduce<ReturnType<typeof linksOn>>(
            async (seen, page) => [...(await seen), ...(await linksOn(canvasElement, page))],
            Promise.resolve([]),
        );
        await expect(new Set(links.filter((l) => l.isOther).map((l) => l.page))).toEqual(new Set(pages));
        await expect(links.filter((l) => l.opensNewTab !== l.isOther || l.saysSo !== l.isOther)).toEqual([]);
    },
};

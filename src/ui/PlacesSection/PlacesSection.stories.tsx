import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, spyOn, waitFor } from 'storybook/test';

import { cvs } from '../../content/cv';
import { places } from '../../content/places';
import { mapFiles } from '../Globe/mapFiles';
import { PlacesSection } from './PlacesSection';

const { favouriteSpot, globe, placesHint, placesIntro } = cvs.en.about;

const meta: Meta<typeof PlacesSection> = {
    title: 'Sections/Places',
    component: PlacesSection,
    args: { theme: 'dark', lang: 'en' },
};
export default meta;

type Story = StoryObj<typeof PlacesSection>;

export const Default: Story = {
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('region', { name: 'Places' })).toBeVisible();
        await expect(canvas.getByText(`${placesIntro} ${placesHint}`)).toBeVisible();
        // Oslo is marked until another choice is made, and its favourite place with it.
        await expect(canvas.getByText(favouriteSpot.text)).toBeVisible();
        await expect(canvas.getAllByRole('button', { pressed: true })).toEqual([
            canvas.getByRole('button', { name: 'Europe' }),
        ]);
    },
};

export const PicksAPlace: Story = {
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Ghent' }));
        await expect(canvas.getByRole('button', { name: 'Ghent' })).toHaveAttribute('aria-pressed', 'true');
        await expect(canvas.getByText('Ghent, Belgium')).toBeVisible();
        await expect(canvas.queryByText(favouriteSpot.text)).toBeNull();

        await userEvent.click(canvas.getByRole('button', { name: 'Spilloteket' }));
        await expect(canvas.getByText('Oslo, Norway')).toBeVisible();
        await expect(canvas.getByText(favouriteSpot.text)).toBeVisible();
    },
};

export const OpensATrip: Story = {
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: 'Oslo' }));
        await userEvent.click(canvas.getByRole('button', { name: 'Road trip in western Norway' }));
        await expect(canvas.getByRole('button', { name: 'Oslo' })).toHaveAttribute('aria-pressed', 'false');
        await expect(canvas.queryByText(favouriteSpot.text)).toBeNull();
        await userEvent.click(canvas.getByRole('button', { name: 'back to Bergen' }));
        await expect(canvas.getByRole('button', { name: 'back to Bergen' })).toHaveAttribute('aria-pressed', 'true');

        await userEvent.click(canvas.getByRole('button', { name: 'Senja, from Tromsø' }));
        await expect(canvas.queryByRole('button', { name: 'Trolltunga' })).toBeNull();
        await expect(canvas.getByRole('button', { name: 'Senja' })).toBeVisible();
    },
};

export const PromisesNoMapWithoutOne: Story = {
    beforeEach: () => {
        spyOn(mapFiles, 'engine').mockRejectedValue(new Error('offline'));
    },
    play: async ({ canvas, userEvent }) => {
        await expect(await canvas.findByText(placesIntro)).toBeVisible();
        await expect(canvas.queryByText(placesHint, { exact: false })).toBeNull();
        await userEvent.click(canvas.getByRole('button', { name: 'Ghent' }));
        await expect(canvas.getByText('Ghent, Belgium')).toBeVisible();
    },
};

export const KeepsTheViewButtonsUnderThePointer: Story = {
    globals: { viewport: { value: 'desktop' } },
    decorators: [
        (Story) => (
            <div style={{ paddingBottom: '100vh' }}>
                <Story />
            </div>
        ),
    ],
    play: async ({ canvas, userEvent }) => {
        await userEvent.click(canvas.getByRole('button', { name: globe.views.norway }));
        const belgium = canvas.getByRole('button', { name: globe.views.belgium });
        // Near the end of the section, where the map column is as tall as the space left for it.
        scrollBy({ top: belgium.getBoundingClientRect().top - 200, behavior: 'instant' });
        const { top } = belgium.getBoundingClientRect();
        await userEvent.click(belgium);
        await expect(belgium).toHaveAttribute('aria-pressed', 'true');
        await expect(belgium.getBoundingClientRect().top).toBe(top);
    },
};

// The width of the page and a window of a laptop, with page above and below the section to scroll through.
const onALaptop: Story = {
    globals: { viewport: { value: 'laptop' } },
    parameters: {
        viewport: { options: { laptop: { name: 'Laptop', styles: { width: '1440px', height: '900px' } } } },
    },
    decorators: [
        (Story) => (
            <div className="page" style={{ paddingBlock: '100vh' }}>
                <Story />
            </div>
        ),
    ],
};

export const KeepsTheViewButtonsInPlaceAroundATrip: Story = {
    ...onALaptop,
    play: async ({ canvas, userEvent }) => {
        const norway = canvas.getByRole('button', { name: globe.views.norway });
        // In view first: a click gives focus, and focus out of view starts a smooth scroll that runs on into the test.
        norway.scrollIntoView({ block: 'center', behavior: 'instant' });
        await userEvent.click(norway);
        // The map is at the end of the list here, which a trip makes longer.
        scrollBy({ top: norway.getBoundingClientRect().top - 500, behavior: 'instant' });
        const { top } = norway.getBoundingClientRect();
        await userEvent.click(canvas.getByRole('button', { name: globe.openTrip.west }));
        await expect(canvas.getByRole('button', { name: 'back to Bergen' })).toBeInTheDocument();
        await expect(norway.getBoundingClientRect().top).toBeCloseTo(top, 1);
        await userEvent.click(norway);
        await expect(canvas.queryByRole('button', { name: 'back to Bergen' })).toBeNull();
        await expect(norway.getBoundingClientRect().top).toBeCloseTo(top, 1);
    },
};

export const StaysPutForAPickLowInTheList: Story = {
    ...onALaptop,
    play: async ({ canvas, canvasElement, userEvent }) => {
        await waitFor(() => expect(canvasElement.querySelector('.globe__overlay')).toBeInTheDocument());
        const orlando = canvas.getByRole('button', { name: 'Orlando' });
        orlando.scrollIntoView({ block: 'center', behavior: 'instant' });
        const { top } = orlando.getBoundingClientRect();
        await userEvent.click(orlando);
        await expect(canvas.getByText('Orlando, Florida, USA')).toBeVisible();
        // A scroll to the map would be smooth, and so on its way by now.
        await new Promise((resolve) => setTimeout(resolve, 300));
        await expect(orlando.getBoundingClientRect().top).toBeCloseTo(top, 1);
    },
};

// A picture that is on the site already stands in for the photo.
const photo = {
    src: '/projects/ds-pulse-component.png',
    alt: { en: 'An example picture', nl: 'Een voorbeeld' },
    line: { en: 'A line about it.', nl: 'Een zin erover.' },
};

export const OpensAPhoto: Story = {
    args: { places: places.map((place) => (place.id === 'tromso' ? { ...place, photo } : place)) },
    play: async ({ canvas, userEvent }) => {
        const trigger = canvas.getByRole('button', { name: 'photo: Tromsø' });
        await userEvent.click(trigger);
        const dialog = canvas.getByRole('dialog', { name: 'Tromsø, Norway. A line about it.' });
        await expect(dialog.querySelector('img')).toHaveAttribute('alt', photo.alt.en);
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
        await expect(trigger).toHaveFocus();
    },
};

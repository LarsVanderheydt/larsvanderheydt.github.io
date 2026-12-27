import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';

import { cvs } from '../../content/cv';
import { places } from '../../content/places';
import { PlacesSection } from './PlacesSection';

const { favouriteSpot } = cvs.en.about;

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

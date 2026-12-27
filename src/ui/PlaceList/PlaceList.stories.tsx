import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';

import { cvs } from '../../content/cv';
import { places, trips } from '../../content/places';
import type { PlaceId } from '../../content/places';
import { PlaceList } from './PlaceList';

const nothing = { view: 'europe', selected: null, trip: null, step: 0 } as const;

const meta: Meta<typeof PlaceList> = {
    title: 'UI/PlaceList',
    component: PlaceList,
    args: {
        places,
        trips,
        about: cvs.en.about,
        lang: 'en',
        state: nothing,
        onPick: fn(),
        onTripStep: fn(),
        onPhoto: fn(),
    },
    // The page puts it under a section title, which its h3s need.
    decorators: [
        (Story) => (
            <div style={{ maxWidth: '28rem' }}>
                <h2>Places</h2>
                <Story />
            </div>
        ),
    ],
};
export default meta;

type Story = StoryObj<typeof PlaceList>;

const placeOf = (id: PlaceId) => places.find((place) => place.id === id);

const buttonsIn = (region: HTMLElement): (string | null)[] =>
    [...region.querySelectorAll('button')].map((button) => button.textContent);

export const Default: Story = {
    play: async ({ canvas, userEvent, args }) => {
        await expect(canvas.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
            'Norway 4',
            'Belgium 8',
            'Rest of Europe 12',
            'North America 2',
        ]);
        await expect(buttonsIn(canvas.getByRole('region', { name: 'Norway 4' }))).toEqual([
            'Oslo',
            'Spilloteket',
            'Bergen',
            'Ørland',
            'Tromsø',
            'Road trip in western Norway',
            'Senja, from Tromsø',
        ]);
        await expect(buttonsIn(canvas.getByRole('region', { name: 'Belgium 8' })).slice(0, 3)).toEqual([
            'Ostend',
            'Antwerp',
            'Bruges',
        ]);
        await userEvent.click(canvas.getByRole('button', { name: 'Ghent' }));
        await expect(args.onPick).toHaveBeenLastCalledWith(placeOf('ghent'));
        await userEvent.click(canvas.getByRole('button', { name: 'Spilloteket' }));
        await expect(args.onPick).toHaveBeenLastCalledWith(placeOf('oslo'));
    },
};

export const WithoutTheUnknownDetails: Story = {
    play: async ({ canvas, canvasElement }) => {
        await expect(canvas.queryByText(/Hiked/)).toBeNull();
        await expect(canvas.queryByText(/photo/i)).toBeNull();
        await expect(canvasElement.textContent).not.toMatch(/undefined|\[|Road trip in western Norway \d/);
    },
};

export const WithTheDetailsFilledIn: Story = {
    args: {
        places: places.map((place) =>
            place.id === 'tromso'
                ? { ...place, photo: { src: '/favicon.svg', alt: { en: '', nl: '' }, line: { en: '', nl: '' } } }
                : place,
        ),
        trips: trips.map((trip) => ({ ...trip, year: 2001, mountain: trip.id === 'senja' ? 'Example' : undefined })),
    },
    play: async ({ canvas, userEvent, args }) => {
        await expect(canvas.getAllByText('2001')).toHaveLength(2);
        await expect(canvas.getByText('Hiked Example')).toBeVisible();
        await userEvent.click(canvas.getByRole('button', { name: 'photo: Tromsø' }));
        await expect(args.onPhoto).toHaveBeenCalledOnce();
        await expect(args.onPick).not.toHaveBeenCalled();
    },
};

export const TripOpen: Story = {
    args: { state: { view: 'norway', selected: null, trip: 'west', step: 2 } },
    play: async ({ canvas, userEvent, args }) => {
        await expect(canvas.getAllByRole('button', { pressed: true }).map((b) => b.textContent)).toEqual([
            'Road trip in western Norway',
            'Gudvangen',
        ]);
        await userEvent.click(canvas.getByRole('button', { name: 'Balestrand' }));
        await expect(args.onTripStep).toHaveBeenLastCalledWith('west', 4);
        await userEvent.click(canvas.getByRole('button', { name: 'back to Bergen' }));
        await expect(args.onTripStep).toHaveBeenLastCalledWith('west', 6);
    },
};

export const Dutch: Story = {
    args: { about: cvs.nl.about, lang: 'nl', state: { ...nothing, selected: 'oslo' } },
    globals: { lang: 'nl' },
    play: async ({ canvas }) => {
        await expect(buttonsIn(canvas.getByRole('region', { name: 'België 8' }))).toEqual([
            'Oostende',
            'Antwerpen',
            'Brugge',
            'Brussel',
            'Dinant',
            'Gent',
            'Leuven',
            'Waterloo',
        ]);
    },
};

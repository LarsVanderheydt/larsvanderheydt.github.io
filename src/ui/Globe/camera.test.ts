import { describe, expect, it } from 'vitest';

import { places, trips } from '../../content/places';
import type { PlaceId } from '../../content/places';
import { cameraFor, flightAt, projectionOf, turnLongitude, turnSecondsAt, views } from './camera';

const place = (id: PlaceId) => places.find((each) => each.id === id);

describe('cameraFor', () => {
    it('shows the open trip, whatever the view', () => {
        expect(cameraFor('belgium', undefined, trips[1])).toEqual(trips[1].camera);
    });

    it('stays put for a place in a country, and leans towards one on a continent', () => {
        expect(cameraFor('belgium', place('dinant'), undefined)).toEqual(views.belgium);
        const { at, zoom } = cameraFor('europe', place('crete'), undefined);
        expect(zoom).toBe(views.europe.zoom);
        expect(at[0]).toBeGreaterThan(views.europe.at[0]);
        expect(at[1]).toBeLessThan(views.europe.at[1]);
    });

    it.each([350, 640])('has every place of a view inside a map of %i pixels', (size) => {
        const outside = places.filter(({ region, at }) => {
            const [x, y] = projectionOf(views[region], size, size)(at) ?? [-1, -1];
            return x < 5 || x > size - 5 || y < 5 || y > size - 5;
        });
        expect(outside).toEqual([]);
    });
});

describe('flightAt', () => {
    it('starts and ends where it should', () => {
        expect(flightAt(views.europe, views.belgium, 0)).toEqual(views.europe);
        const { at, zoom } = flightAt(views.europe, views.belgium, 1);
        expect(zoom).toBeCloseTo(39);
        expect(at[0]).toBeCloseTo(4.4);
        expect(at[1]).toBeCloseTo(50.5);
    });

    it('takes the short way round the globe', () => {
        const from = { at: [170, 0] as [number, number], zoom: 1 };
        expect(flightAt(from, { ...from, at: [-170, 0] }, 0.5).at[0]).toBeCloseTo(180);
    });
});

describe('the slow turn', () => {
    it('goes on from where the globe stands, and never leaves the part with places', () => {
        expect(turnLongitude(turnSecondsAt(-40))).toBeCloseTo(-40);
        expect(turnLongitude(turnSecondsAt(120))).toBeCloseTo(10);
        expect(turnLongitude(40)).toBeCloseTo(-70);
    });
});

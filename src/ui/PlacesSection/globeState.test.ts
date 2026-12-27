import { describe, expect, it } from 'vitest';

import { places } from '../../content/places';
import type { Place, PlaceId } from '../../content/places';
import { firstState, openTrip, openView, pickInList, pickOnMap } from './globeState';

const placeOf = (id: PlaceId): Place => {
    const place = places.find((p) => p.id === id);
    if (!place) throw new Error(`No place ${id}.`);
    return place;
};

describe('picking a place', () => {
    it('shows its region from the list', () => {
        expect(pickInList(placeOf('miami'))).toEqual({ view: 'america', selected: 'miami', trip: null, step: 0 });
    });

    it('keeps the view on the map', () => {
        expect(pickOnMap(firstState, placeOf('bergen'))).toEqual({ ...firstState, selected: 'bergen' });
    });

    it('shows its region from the whole globe and from an open trip', () => {
        const bergen = pickInList(placeOf('bergen'));
        expect(pickOnMap(openView('globe'), placeOf('bergen'))).toEqual(bergen);
        expect(pickOnMap(openTrip('west', 3), placeOf('bergen'))).toEqual(bergen);
    });

    it('is a new choice when it is the same place again', () => {
        const state = pickInList(placeOf('ghent'));
        expect(pickOnMap(state, placeOf('ghent'))).not.toBe(state);
    });
});

describe('a view and a trip', () => {
    it('replace each other and the selected place', () => {
        expect(openView('belgium')).toEqual({ view: 'belgium', selected: null, trip: null, step: 0 });
        expect(openTrip('senja', 1)).toEqual({ view: 'norway', selected: null, trip: 'senja', step: 1 });
    });
});

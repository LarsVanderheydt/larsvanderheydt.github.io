import type { GlobeView, Place, TripId } from '../../content/places';
import type { GlobeState } from '../Globe/GlobeProps';

export const firstState: GlobeState = { view: 'europe', selected: null, trip: null, step: 0 };

/** A place picked in the list always shows its region. */
export const pickInList = (place: Place): GlobeState => ({ ...firstState, view: place.region, selected: place.id });

/** A pin picked on the map keeps the view, unless it is the whole globe or an open trip. */
export const pickOnMap = (state: GlobeState, place: Place): GlobeState =>
    state.trip || state.view === 'globe' ? pickInList(place) : { ...state, selected: place.id };

export const openView = (view: GlobeView): GlobeState => ({ ...firstState, view });

export const openTrip = (trip: TripId, step: number): GlobeState => ({ ...firstState, view: 'norway', trip, step });

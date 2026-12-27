import type { ReactNode } from 'react';

import type { About, GlobeLabels } from '../../content/cv';
import type { GlobeView, Place, PlaceId, Trip, TripId } from '../../content/places';
import type { Theme } from '../../theme/theme';

export type GlobeState = {
    view: GlobeView;
    selected: PlaceId | null;
    // An open trip takes over the map: no view is pressed and no place is selected.
    trip: TripId | null;
    // The stop of the open trip, from 0. A loop has one step more than it has stops: back at the first. 0 without a trip.
    step: number;
};

export type GlobeProps = {
    places: Place[];
    trips: Trip[];
    names: About['names'];
    labels: GlobeLabels;
    // The canvas cannot inherit the page's colours, so it reads them again when this changes.
    theme: Theme;
    /**
     * Every new object is one choice of the visitor, also with equal values: picking the same place again brings the
     * map back after a drag. The map moves to it, and scrolls into view unless the choice was made on the globe itself.
     */
    state: GlobeState;
    /** A pin was picked on the map. The view stays, except from `globe` or an open trip, which go to the place's region. */
    onPick: (place: PlaceId) => void;
    /** Previous, Next or a stop on the map; also opens a trip, at step 0. */
    onTripStep: (trip: TripId, step: number) => void;
    /** A view button was pressed. Closes the trip and clears the selected place. */
    onView: (view: GlobeView) => void;
    /** The map cannot be drawn: no view or trip buttons, only the steps and the children. */
    onFail?: () => void;
    /** Shown between the trip bar and the hint: the name of the selected place and the favourite spot. */
    children?: ReactNode;
};

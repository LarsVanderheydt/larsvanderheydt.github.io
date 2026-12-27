import { geoOrthographic } from 'd3-geo';
import type { GeoProjection } from 'd3-geo';

import type { Coordinates, GlobeView, Place, Region, Trip } from '../../content/places';

// `zoom` 1 shows the whole globe.
export type Camera = { at: Coordinates; zoom: number };

export const views: Record<GlobeView, Camera> = {
    globe: { at: [10, 42], zoom: 1 },
    europe: { at: [10, 53], zoom: 3.15 },
    america: { at: [-81, 28], zoom: 3.6 },
    norway: { at: [14.2, 64.9], zoom: 7.2 },
    belgium: { at: [4.4, 50.5], zoom: 39 },
};

// From here on the map is flat enough to fill the whole square, and a trip shows its stops.
export const closeZoom = 20;

export const radiusOf = (width: number, height: number, zoom: number): number => Math.min(width, height) * 0.47 * zoom;

export const projectionOf = ({ at, zoom }: Camera, width: number, height: number): GeoProjection =>
    geoOrthographic()
        .rotate([-at[0], -at[1]])
        .translate([width / 2, height / 2])
        .scale(radiusOf(width, height, zoom))
        .clipAngle(zoom > closeZoom ? 12 : 90)
        .precision(0.4);

// A country with a view of its own, against a continent.
export const hasCloseView = (region: Region): boolean => views[region].zoom > 5;

export const cameraFor = (view: GlobeView, selected: Place | undefined, trip: Trip | undefined): Camera => {
    if (trip) return trip.camera;
    const { at, zoom } = views[view];
    if (!selected || selected.region !== view || hasCloseView(selected.region)) return { at, zoom };
    // A continent moves only part of the way, so the places around the chosen one stay in sight.
    return { at: [at[0] + (selected.at[0] - at[0]) * 0.45, at[1] + (selected.at[1] - at[1]) * 0.3], zoom };
};

const easeInOut = (t: number): number => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** The camera at `t`, from 0 to 1, on its way from one to the other. */
export const flightAt = (from: Camera, to: Camera, t: number): Camera => {
    const eased = easeInOut(t);
    const zoom = from.zoom * (to.zoom / from.zoom) ** eased;
    // Moves the most while zoomed out, so a far place does not race past at full zoom.
    const moved = Math.abs(to.zoom / from.zoom - 1) < 0.3 ? eased : (1 - from.zoom / zoom) / (1 - from.zoom / to.zoom);
    const eastwards = ((to.at[0] - from.at[0] + 540) % 360) - 180;
    return { at: [from.at[0] + eastwards * moved, from.at[1] + (to.at[1] - from.at[1]) * moved], zoom };
};

// The slow turn of the whole globe: from Europe over the Atlantic to Florida and back, once every 80 seconds.
const turnSeconds = 80;

export const turnLongitude = (seconds: number): number => -30 + 40 * Math.cos((seconds / turnSeconds) * 2 * Math.PI);

/** Where in the turn a longitude lies, so the turn goes on from there. */
export const turnSecondsAt = (longitude: number): number =>
    (Math.acos(Math.max(-1, Math.min(1, (longitude + 30) / 40))) * turnSeconds) / (2 * Math.PI);

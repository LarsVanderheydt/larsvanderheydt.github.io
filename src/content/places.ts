import type { Lang } from '../i18n/lang';

// Longitude first, then latitude, in degrees.
export type Coordinates = [longitude: number, latitude: number];

export type PlaceId =
    | 'ostend'
    | 'oslo'
    | 'aix-en-provence'
    | 'amsterdam'
    | 'antwerp'
    | 'belgrade'
    | 'bergen'
    | 'bruges'
    | 'brussels'
    | 'copenhagen'
    | 'crete'
    | 'dinant'
    | 'dublin'
    | 'edinburgh'
    | 'ghent'
    | 'leuven'
    | 'london'
    | 'miami'
    | 'orland'
    | 'orlando'
    | 'paris'
    | 'prague'
    | 'rotterdam'
    | 'timisoara'
    | 'tromso'
    | 'waterloo';

// The groups of the list, each also a view of the map.
export type Region = 'norway' | 'belgium' | 'europe' | 'america';

export type GlobeView = Region | 'globe';

export type Photo = { src: string; alt: Record<Lang, string>; line: Record<Lang, string> };

export type Place = {
    id: PlaceId;
    at: Coordinates;
    region: Region;
    lived?: true;
    /** @todo Lars picks the photos. Without one the place has no button for it. */
    photo?: Photo;
};

export type TripId = 'west' | 'senja';

// Where a trip stops and the list has no place of its own.
export type TripOnlyStopId = 'trolltunga' | 'gudvangen' | 'kaupanger' | 'balestrand' | 'tveit-camping' | 'senja';

export type StopId = PlaceId | TripOnlyStopId;

/** A stop that shares its id with a {@link Place} takes over that place's pin while the trip is open. */
export type Stop = { id: StopId; at: Coordinates };

export type Trip = {
    id: TripId;
    stops: [Stop, Stop, ...Stop[]];
    // The route closes at the first stop, which then also counts as the last step.
    loop?: true;
    // How far a route of two stops curves away from the straight line, as a part of its length.
    bend?: number;
    // How far each leg swings to both sides, as a part of its length.
    sway: number;
    // Without one, a dot drives the route.
    vehicle?: 'car';
    // `zoom` 1 shows the whole globe.
    camera: { at: Coordinates; zoom: number };
    /** @todo Lars fills in the year. */
    year?: number;
    /** @todo Lars fills in the mountain hiked on Senja; without one the list leaves the line out. */
    mountain?: string;
};

// The place the map marks while none is picked.
export const currentHome: PlaceId = 'oslo';

export const places: Place[] = [
    { id: 'ostend', region: 'belgium', at: [2.92, 51.23], lived: true },
    { id: 'oslo', region: 'norway', at: [10.75, 59.91], lived: true },
    { id: 'aix-en-provence', region: 'europe', at: [5.45, 43.53] },
    { id: 'amsterdam', region: 'europe', at: [4.9, 52.37] },
    { id: 'antwerp', region: 'belgium', at: [4.4, 51.218] },
    { id: 'belgrade', region: 'europe', at: [20.46, 44.79] },
    { id: 'bergen', region: 'norway', at: [5.32, 60.39] },
    { id: 'bruges', region: 'belgium', at: [3.224, 51.209] },
    { id: 'brussels', region: 'belgium', at: [4.353, 50.847] },
    { id: 'copenhagen', region: 'europe', at: [12.57, 55.68] },
    { id: 'crete', region: 'europe', at: [24.9, 35.24] },
    { id: 'dinant', region: 'belgium', at: [4.917, 50.267] },
    { id: 'dublin', region: 'europe', at: [-6.26, 53.35] },
    { id: 'edinburgh', region: 'europe', at: [-3.19, 55.95] },
    { id: 'ghent', region: 'belgium', at: [3.725, 51.054] },
    { id: 'leuven', region: 'belgium', at: [4.7, 50.883] },
    { id: 'london', region: 'europe', at: [-0.13, 51.51] },
    { id: 'miami', region: 'america', at: [-80.19, 25.76] },
    { id: 'orland', region: 'norway', at: [9.6, 63.7] },
    { id: 'orlando', region: 'america', at: [-81.38, 28.54] },
    { id: 'paris', region: 'europe', at: [2.35, 48.86] },
    { id: 'prague', region: 'europe', at: [14.42, 50.09] },
    { id: 'rotterdam', region: 'europe', at: [4.48, 51.92] },
    { id: 'timisoara', region: 'europe', at: [21.23, 45.75] },
    { id: 'tromso', region: 'norway', at: [18.96, 69.65] },
    { id: 'waterloo', region: 'belgium', at: [4.398, 50.717] },
];

export const trips: Trip[] = [
    {
        id: 'west',
        loop: true,
        sway: 0.11,
        vehicle: 'car',
        camera: { at: [6.3, 60.68], zoom: 90 },
        stops: [
            { id: 'bergen', at: [5.33, 60.3894] },
            { id: 'trolltunga', at: [6.754, 60.133] },
            { id: 'gudvangen', at: [6.8396, 60.8791] },
            { id: 'kaupanger', at: [7.245, 61.1842] },
            { id: 'balestrand', at: [6.5361, 61.2096] },
            { id: 'tveit-camping', at: [6.6222, 61.1451] },
        ],
    },
    {
        id: 'senja',
        bend: 0.13,
        sway: 0.13,
        vehicle: 'car',
        camera: { at: [18.1, 69.48], zoom: 92 },
        stops: [
            { id: 'tromso', at: [18.9556, 69.6517] },
            { id: 'senja', at: [17.4591, 69.304] },
        ],
    },
];

import type { About } from '../../content/cv';
import type { Place, PlaceId, Region, Trip, TripId } from '../../content/places';
import type { Lang } from '../../i18n/lang';
import type { GlobeState } from '../Globe/GlobeProps';
import './PlaceList.css';

// The stops make the list longer. The map beside it needs to know by how much, or it slides down along the longer list.
const reportHeight = (stops: HTMLElement | null): (() => void) | undefined => {
    const parent = stops?.closest<HTMLElement>('.places');
    if (!stops || !parent) return undefined;
    parent.style.setProperty('--open-trip', `${stops.getBoundingClientRect().height}px`);
    return () => parent.style.removeProperty('--open-trip');
};

const regions: Region[] = ['norway', 'belgium', 'europe', 'america'];

type Props = {
    places: Place[];
    trips: Trip[];
    about: About;
    // Sorts the names, which are translated.
    lang: Lang;
    state: GlobeState;
    onPick: (place: Place) => void;
    onTripStep: (trip: TripId, step: number) => void;
    onPhoto: (place: Place) => void;
};

/** Every place and trip as buttons, which work without the map. */
export function PlaceList({ places, trips, about, lang, state, onPick, onTripStep, onPhoto }: Props) {
    const { names, countries, favouriteSpot } = about;
    const livedNotes: Partial<Record<PlaceId, string>> = about.livedNotes;
    const byName = (a: Place, b: Place): number =>
        Number(b.lived ?? false) - Number(a.lived ?? false) || names[a.id].localeCompare(names[b.id], lang);

    const placeItem = (place: Place) => {
        // At home the country is the heading above the list.
        const isAbroad = place.region === 'europe' || place.region === 'america';
        const note = livedNotes[place.id] ?? (isAbroad ? countries[place.id] : null);
        const isSelected = state.selected === place.id;

        return (
            <li key={place.id}>
                <button
                    type="button"
                    className={place.lived ? 'place-list__button place-list__button--lived' : 'place-list__button'}
                    aria-pressed={isSelected}
                    onClick={() => onPick(place)}
                >
                    {names[place.id]}
                </button>
                {note && <span className="place-list__note"> {note}</span>}
                {place.photo && (
                    <button
                        type="button"
                        className="place-list__button place-list__photo"
                        aria-label={`${about.photo}: ${names[place.id]}`}
                        onClick={() => onPhoto(place)}
                    >
                        {about.photo}
                    </button>
                )}
                {place.id === favouriteSpot.place && (
                    <p className="place-list__spot">
                        <button
                            type="button"
                            className="place-list__button"
                            aria-pressed={isSelected}
                            onClick={() => onPick(place)}
                        >
                            {favouriteSpot.name}
                        </button>
                        <span className="place-list__note"> {favouriteSpot.note}</span>
                    </p>
                )}
            </li>
        );
    };

    const stopButton = (trip: Trip, step: number, text: string) => (
        <button
            type="button"
            className="place-list__button"
            aria-pressed={state.step === step}
            onClick={() => onTripStep(trip.id, step)}
        >
            {text}
        </button>
    );

    const tripItem = (trip: Trip) => {
        const { west, senja } = about.trips;
        const isOpen = state.trip === trip.id;

        return (
            <li key={trip.id}>
                <button
                    type="button"
                    className="place-list__button place-list__button--trip"
                    aria-pressed={isOpen}
                    onClick={() => onTripStep(trip.id, 0)}
                >
                    {about.trips[trip.id].name}
                </button>
                {trip.year && <span className="place-list__note"> {trip.year}</span>}
                {trip.id === 'west' && <p className="place-list__how">{west.how}</p>}
                {isOpen && (
                    <div className="place-list__open" ref={reportHeight}>
                        <ol className="place-list__stops">
                            {trip.stops.map((stop, step) => (
                                <li key={stop.id}>{stopButton(trip, step, names[stop.id])}</li>
                            ))}
                        </ol>
                        {trip.loop && (
                            <p className="place-list__end">
                                {west.and} {stopButton(trip, trip.stops.length, west.back)}
                            </p>
                        )}
                    </div>
                )}
                {trip.mountain && (
                    <p className="place-list__end">
                        {senja.hiked} {trip.mountain}
                    </p>
                )}
            </li>
        );
    };

    return (
        <div className="place-list">
            {regions.map((region) => {
                const inRegion = places.filter((p) => p.region === region).toSorted(byName);

                return (
                    <section key={region} aria-labelledby={`region-${region}`}>
                        <h3 id={`region-${region}`}>
                            {about.regions[region]} <span className="place-list__count">{inRegion.length}</span>
                        </h3>
                        <ul className={region === 'norway' ? 'place-list__places' : 'place-list__places--columns'}>
                            {inRegion.map(placeItem)}
                        </ul>
                        {region === 'norway' && <ul className="place-list__trips">{trips.map(tripItem)}</ul>}
                    </section>
                );
            })}
        </div>
    );
}

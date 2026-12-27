import { useState } from 'react';

import { currentHome, places as allPlaces, trips as allTrips } from '../../content/places';
import type { Place, PlaceId, Trip } from '../../content/places';
import { useCv } from '../../i18n/CvContext';
import type { Lang } from '../../i18n/lang';
import type { Theme } from '../../theme/theme';
import { DocSection } from '../DocSection/DocSection';
import { Globe } from '../Globe/Globe';
import type { GlobeState } from '../Globe/GlobeProps';
import { PlaceList } from '../PlaceList/PlaceList';
import { ScreenshotDialog } from '../ScreenshotDialog/ScreenshotDialog';
import { firstState, openTrip, openView, pickInList, pickOnMap } from './globeState';
import './PlacesSection.css';

type Props = { theme: Theme; lang: Lang; places?: Place[]; trips?: Trip[] };

// Without a choice, the map marks the current home where it is in view.
const markedPlace = ({ selected, trip, view }: GlobeState): PlaceId | null => {
    if (trip) return null;
    return selected ?? (view === 'europe' || view === 'norway' ? currentHome : null);
};

export function PlacesSection({ theme, lang, places = allPlaces, trips = allTrips }: Props) {
    const { about } = useCv();
    const [state, setState] = useState<GlobeState>(firstState);
    const [hasMap, setHasMap] = useState(true);
    const [photoOf, setPhotoOf] = useState<Place | null>(null);
    const { names, countries, favouriteSpot } = about;
    const nameOf = (id: PlaceId): string => `${names[id]}, ${countries[id]}`;

    const onPick = (id: PlaceId): void => {
        const place = places.find((p) => p.id === id);
        if (place) setState((current) => pickOnMap(current, place));
    };
    const shots = photoOf?.photo
        ? [
              {
                  src: photoOf.photo.src,
                  alt: photoOf.photo.alt[lang],
                  placeholder: nameOf(photoOf.id),
                  caption: `${nameOf(photoOf.id)}. ${photoOf.photo.line[lang]}`,
              },
          ]
        : [];

    return (
        <DocSection id="places" title={about.placesTitle}>
            <p className="section-intro">{hasMap ? `${about.placesIntro} ${about.placesHint}` : about.placesIntro}</p>
            <div className="places">
                <Globe
                    places={places}
                    trips={trips}
                    names={names}
                    labels={about.globe}
                    theme={theme}
                    state={state}
                    onPick={onPick}
                    onTripStep={(trip, step) => setState(openTrip(trip, step))}
                    onView={(view) => setState(openView(view))}
                    onFail={() => setHasMap(false)}
                >
                    <p className="places__now" aria-live="polite">
                        {state.selected && nameOf(state.selected)}
                    </p>
                    <div aria-live="polite">
                        {markedPlace(state) === favouriteSpot.place && (
                            <div className="places__spot">
                                <h3>{favouriteSpot.name}</h3>
                                <p>{favouriteSpot.text}</p>
                            </div>
                        )}
                    </div>
                </Globe>
                <PlaceList
                    places={places}
                    trips={trips}
                    about={about}
                    lang={lang}
                    state={state}
                    onPick={(place) => setState(pickInList(place))}
                    onTripStep={(trip, step) => setState(openTrip(trip, step))}
                    onPhoto={setPhotoOf}
                />
            </div>
            <ScreenshotDialog
                shots={shots}
                index={photoOf ? 0 : null}
                onIndexChange={() => {}}
                onClose={() => setPhotoOf(null)}
            />
        </DocSection>
    );
}

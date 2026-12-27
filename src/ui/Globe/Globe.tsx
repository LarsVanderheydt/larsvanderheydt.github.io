import { useEffect, useRef, useState } from 'react';

import type { GlobeView, Place, TripId } from '../../content/places';
import { useReducedMotion } from '../../shaders/useReducedMotion';
import type { Engine } from './engine';
import type { GlobeProps } from './GlobeProps';
import { mapFiles } from './mapFiles';
import './Globe.css';

const viewOrder: GlobeView[] = ['europe', 'norway', 'belgium', 'america', 'globe'];

const isInEurope = ({ region }: Place): boolean => region !== 'america';

// On a phone the map scrolls away above the list, so a choice in the list brings it back.
const bringIntoView = (stage: HTMLElement, isStill: boolean): void => {
    const { top, bottom, height } = stage.getBoundingClientRect();
    if (bottom < height * 0.6 || top > window.innerHeight * 0.6) {
        stage.scrollIntoView({ block: 'center', behavior: isStill ? 'instant' : 'smooth' });
    }
};

/**
 * The map of all places and trips, with its view buttons and the steps of the open trip. The page owns the state, so
 * its list keeps working when the map cannot be drawn; then only the steps and the children show.
 */
export function Globe(props: GlobeProps) {
    const { places, trips, names, labels, theme, state, onTripStep, onView, children } = props;
    const isStill = useReducedMotion();
    const [hasFailed, setHasFailed] = useState(false);
    const [isTurning, setIsTurning] = useState(false);
    const canvas = useRef<HTMLCanvasElement>(null);
    const next = useRef<HTMLButtonElement>(null);
    const engine = useRef<Engine>(null);
    // The state the map last answered, and where the choice for the state on its way was made.
    const shown = useRef(state);
    const source = useRef<'map' | 'button' | null>(null);
    const latest = useRef({ props, isStill });

    useEffect(() => {
        latest.current = { props, isStill };
    });

    useEffect(() => {
        let isGone = false;
        const start = async (): Promise<void> => {
            const [{ createEngine }, world] = await Promise.all([mapFiles.engine(), mapFiles.world()]);
            if (isGone || !canvas.current) return;
            const { props: current, isStill: still } = latest.current;
            engine.current = createEngine({
                canvas: canvas.current,
                world,
                content: { ...current, tripNames: current.labels.tripNames },
                state: current.state,
                isStill: still,
                onPick: (place) => {
                    source.current = 'map';
                    latest.current.props.onPick(place);
                },
                onTripStep: (trip, step) => {
                    source.current = 'map';
                    latest.current.props.onTripStep(trip, step);
                },
                onTurningChange: setIsTurning,
            });
        };
        start().catch(() => {
            if (isGone) return;
            setHasFailed(true);
            latest.current.props.onFail?.();
        });
        return () => {
            isGone = true;
            engine.current?.destroy();
            engine.current = null;
        };
    }, []);

    useEffect(() => {
        engine.current?.setContent({ places, trips, names, tripNames: labels.tripNames });
    }, [places, trips, names, labels.tripNames]);

    useEffect(() => {
        engine.current?.setStill(isStill);
    }, [isStill]);

    useEffect(() => {
        // The page sets the theme in an effect of its own, which runs after this one.
        const frame = requestAnimationFrame(() => engine.current?.readColours());
        return () => cancelAnimationFrame(frame);
        // oxlint-disable-next-line react/exhaustive-effect-dependencies -- the colours come from the page, the theme says when
    }, [theme]);

    useEffect(() => {
        if (shown.current === state) return;
        shown.current = state;
        const from = source.current;
        source.current = null;
        engine.current?.setState(state, from === 'map');
        if (from === null && canvas.current) bringIntoView(canvas.current, latest.current.isStill);
    }, [state]);

    const trip = trips.find(({ id }) => id === state.trip);
    const lastStep = trip ? trip.stops.length - (trip.loop ? 0 : 1) : 0;
    const isBack = trip !== undefined && state.step === trip.stops.length;

    const chooseView = (view: GlobeView): void => {
        source.current = 'button';
        onView(view);
    };
    const goTo = (id: TripId, step: number): void => {
        source.current = 'button';
        onTripStep(id, step);
    };
    const openTrip = (id: TripId): void => {
        goTo(id, 0);
        // The button goes away with the row it is in.
        requestAnimationFrame(() => next.current?.focus({ preventScroll: true }));
    };

    const outside = places.filter((place) => !isInEurope(place)).length;
    const hasHint = !trip && !state.selected && !(state.view === 'globe' && isTurning);

    return (
        <div className="globe">
            {!hasFailed && (
                <div className="globe__stage">
                    <canvas
                        ref={canvas}
                        className="globe__map"
                        // Not an image: a screen reader keeps the arrow keys to itself on one.
                        // oxlint-disable-next-line jsx-a11y/no-interactive-element-to-noninteractive-role -- it takes keys
                        role="application"
                        aria-label={labels.canvas}
                        aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
                    />
                </div>
            )}
            <div className="globe__under">
                {!hasFailed && (
                    <>
                        <div className="globe__bar">
                            {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- buttons, not a set of form fields */}
                            <div className="globe__buttons" role="group" aria-label={labels.viewsLabel}>
                                {viewOrder.map((view) => (
                                    <button
                                        key={view}
                                        type="button"
                                        className="pill-button"
                                        aria-pressed={!trip && state.view === view}
                                        onClick={() => chooseView(view)}
                                    >
                                        {labels.views[view]}
                                    </button>
                                ))}
                            </div>
                            {!trip && state.view === 'globe' && !isStill && (
                                <button
                                    type="button"
                                    className="pill-button"
                                    onClick={() => engine.current?.setTurning(!isTurning)}
                                >
                                    {isTurning ? labels.pause : labels.turn}
                                </button>
                            )}
                        </div>
                        {!trip && state.view === 'norway' && (
                            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- buttons, not a set of form fields
                            <div className="globe__buttons globe__trips" role="group" aria-label={labels.tripsLabel}>
                                {trips.map(({ id }) => (
                                    <button key={id} type="button" className="pill-button" onClick={() => openTrip(id)}>
                                        {labels.openTrip[id]}
                                    </button>
                                ))}
                            </div>
                        )}
                    </>
                )}
                {trip && (
                    <div className="globe__trip">
                        <p aria-live="polite">
                            <span className="globe__stop">
                                {isBack
                                    ? `${labels.backIn} ${names[trip.stops[0].id]}`
                                    : names[trip.stops[state.step].id]}
                            </span>{' '}
                            <span className="globe__step">
                                {isBack
                                    ? labels.endOfTrip
                                    : `${labels.stop} ${state.step + 1} ${labels.of} ${trip.stops.length}`}
                            </span>
                        </p>
                        <div className="globe__steps">
                            {/* aria-disabled, so the focus stays on the button at either end. */}
                            <button
                                type="button"
                                className="pill-button"
                                aria-disabled={state.step === 0}
                                onClick={() => state.step > 0 && goTo(trip.id, state.step - 1)}
                            >
                                {labels.previous}
                            </button>
                            <button
                                ref={next}
                                type="button"
                                className="pill-button"
                                aria-disabled={state.step === lastStep}
                                onClick={() => state.step < lastStep && goTo(trip.id, state.step + 1)}
                            >
                                {labels.next}
                            </button>
                        </div>
                        {!hasFailed && <p className="globe__note">{labels.notExact}</p>}
                    </div>
                )}
                {children}
                {!hasFailed && hasHint && (
                    <p className="globe__hint">
                        {labels.dragHint}
                        {state.view === 'europe' && ` ${outside} ${labels.outsideEurope}`}
                    </p>
                )}
            </div>
        </div>
    );
}

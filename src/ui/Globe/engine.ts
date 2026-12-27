import type { PlaceId, Trip, TripId } from '../../content/places';
import { cameraFor, closeZoom, flightAt, radiusOf, turnLongitude, turnSecondsAt, views } from './camera';
import type { Camera } from './camera';
import { readColours } from './colours';
import { decodeDetail, decodeWorld } from './decode';
import type { DetailPiece, WorldFile } from './decode';
import type { GlobeState } from './GlobeProps';
import { createGlow } from './glow';
import { paintGround } from './ground';
import type { Point } from './labels';
import { mapFiles } from './mapFiles';
import { paintOverlay } from './overlay';
import type { DrawnTrip, MapContent, Pin } from './overlay';
import { routeOf } from './route';
import type { Route } from './route';

type Options = {
    canvas: HTMLCanvasElement;
    world: WorldFile;
    content: MapContent;
    state: GlobeState;
    isStill: boolean;
    // Both for choices made on the map itself; the caller answers with a new state.
    onPick: (place: PlaceId) => void;
    onTripStep: (trip: TripId, step: number) => void;
    onTurningChange: (isTurning: boolean) => void;
};

export type Engine = {
    /** `isFromMap` leaves the map where it is, unless the view changes with the choice. */
    setState: (state: GlobeState, isFromMap: boolean) => void;
    setContent: (content: MapContent) => void;
    setStill: (isStill: boolean) => void;
    setTurning: (isTurning: boolean) => void;
    readColours: () => void;
    destroy: () => void;
};

type DetailView = 'norway' | 'belgium';

const contextOf = (canvas: HTMLCanvasElement): CanvasRenderingContext2D => {
    const context = canvas.getContext('2d');
    if (!context) throw new Error('This browser cannot draw the map.');
    return context;
};

const degreesPerRadian = 57.3;
const maxLatitude = 80;
// In pixels.
const dragThreshold = 4;
const keyStep = 48;
const keyMoves: Record<string, Point> = {
    ArrowLeft: [keyStep, 0],
    ArrowRight: [-keyStep, 0],
    ArrowUp: [0, keyStep],
    ArrowDown: [0, -keyStep],
};

const isAt = (a: Camera, b: Camera): boolean =>
    Math.hypot(a.at[0] - b.at[0], a.at[1] - b.at[1]) < 0.01 && Math.abs(a.zoom / b.zoom - 1) < 0.01;

/**
 * Draws the map and answers the pointer and the arrow keys on it. Two canvases on top of each other: the land below,
 * painted again only when the map moves, and the pins, routes and names above. The glow lies between them.
 */
export const createEngine = (options: Options): Engine => {
    const { canvas, onPick, onTripStep, onTurningChange } = options;
    const stage = canvas.parentElement;
    if (!stage) throw new Error('The map needs an element around its canvas.');
    const groundContext = contextOf(canvas);
    const overlay = document.createElement('canvas');
    const overlayContext = contextOf(overlay);
    const world = decodeWorld(options.world);
    const listening = new AbortController();
    const { signal } = listening;

    let { content, state, isStill } = options;
    let colours = readColours(stage);
    const routes = new Map<Trip, Route>();
    const details = new Map<DetailView, DetailPiece[]>();

    let camera: Camera = views[state.view];
    let paintedGround = '';
    let pins: Pin[] = [];
    let drawnTrips: DrawnTrip[] = [];

    let flightFrame = 0;
    let rideFrame = 0;
    let turnFrame = 0;
    let turnDelay = 0;
    let isTurning = false;
    let isOnScreen = false;
    let isRiding = false;
    // On the route, in legs from the first stop: 1.5 is halfway the second leg.
    let position = state.step;
    let isDrivingBack = false;
    // Counts the picks, so the glow flares again when the same place is picked twice.
    let pickCount = 0;
    let car: { angle: number; drawnAt: number } | null = null;

    const glow = createGlow(stage);
    overlay.setAttribute('aria-hidden', 'true');
    overlay.className = 'globe__overlay';
    stage.append(overlay);

    const openTrip = (): Trip | undefined => content.trips.find(({ id }) => id === state.trip);

    const routeFor = (trip: Trip): Route => {
        const route = routes.get(trip) ?? routeOf(trip);
        routes.set(trip, route);
        return route;
    };

    // Turns the car along with the line. When it starts to drive the other way it swings round instead of jumping.
    const carAngle = ([x, y]: Point): number => {
        const now = performance.now();
        const wanted = isDrivingBack ? Math.atan2(-y, -x) : Math.atan2(y, x);
        const left = car ? Math.atan2(Math.sin(wanted - car.angle), Math.cos(wanted - car.angle)) : 0;
        const angle =
            car && !isStill ? car.angle + left * (1 - Math.exp(-Math.min(60, now - car.drawnAt) / 70)) : wanted;
        car = { angle, drawnAt: now };
        return angle;
    };

    const draw = (): void => {
        const { clientWidth: width, clientHeight: height } = canvas;
        if (!width) return;
        const ratio = devicePixelRatio;
        for (const each of [canvas, overlay]) {
            if (each.width !== Math.round(width * ratio)) each.width = Math.round(width * ratio);
            if (each.height !== Math.round(height * ratio)) each.height = Math.round(height * ratio);
        }

        const trip = openTrip();
        const pieces = [...details].flatMap(([view, group]) =>
            group.map((piece) => ({
                ...piece,
                arrivalZoom: !trip && view === state.view ? views[view].zoom : undefined,
            })),
        );
        const ground = JSON.stringify([
            camera,
            width,
            height,
            ratio,
            colours,
            pieces.map((piece) => piece.arrivalZoom),
        ]);
        if (ground !== paintedGround) {
            paintedGround = ground;
            groundContext.setTransform(ratio, 0, 0, ratio, 0, 0);
            paintGround(groundContext, { camera, width, height, colours, world, pieces });
        }

        overlayContext.setTransform(ratio, 0, 0, ratio, 0, 0);
        const drawn = paintOverlay(overlayContext, {
            camera,
            width,
            height,
            colours,
            content,
            routeOf: routeFor,
            selected: state.selected,
            ride: trip ? { trip, step: state.step, position, isRiding } : null,
            carAngle,
        });
        pins = drawn.pins;
        drawnTrips = drawn.trips;
        glow.moveTo(
            drawn.lit && {
                key: `${drawn.lit.pin.id} ${pickCount}`,
                x: drawn.lit.pin.x,
                y: drawn.lit.pin.y,
                scale: drawn.lit.scale,
                opacity: trip ? 0.6 : 1,
            },
        );
    };

    const loadDetail = async (view: DetailView): Promise<void> => {
        if (details.has(view)) return;
        try {
            const pieces = decodeDetail(await mapFiles[view]());
            details.set(view, pieces);
            if (!signal.aborted) draw();
        } catch {
            // The coarse coast stays, and the next time the view opens it asks again.
        }
    };

    const setTurning = (next: boolean): void => {
        clearTimeout(turnDelay);
        cancelAnimationFrame(turnFrame);
        turnFrame = 0;
        if (next !== isTurning) {
            isTurning = next;
            onTurningChange(next);
        }
        if (next) turn();
    };

    const turn = (): void => {
        if (!isTurning || !isOnScreen || turnFrame) return;
        let seconds = turnSecondsAt(camera.at[0]);
        let last = 0;
        const step = (now: number): void => {
            turnFrame = requestAnimationFrame(step);
            // About 30 times a second: enough for a turn this slow.
            if (now - last <= 33) return;
            seconds += Math.min(now - last, 100) / 1000;
            last = now;
            const latitude = camera.at[1] + (views.globe.at[1] - camera.at[1]) * 0.05;
            camera = { at: [turnLongitude(seconds), latitude], zoom: camera.zoom };
            draw();
        };
        turnFrame = requestAnimationFrame(step);
    };

    const flyTo = (target: Camera, onArrival?: () => void): void => {
        cancelAnimationFrame(flightFrame);
        flightFrame = 0;
        const from = camera;
        const started = performance.now();
        const duration = Math.max(from.zoom, target.zoom) > closeZoom ? 1600 : 900;
        const step = (now: number): void => {
            const t = isStill ? 1 : Math.max(0, Math.min(1, (now - started) / duration));
            camera = t === 1 ? target : flightAt(from, target, t);
            flightFrame = t === 1 ? 0 : requestAnimationFrame(step);
            draw();
            if (t === 1) onArrival?.();
        };
        step(started);
    };

    const stopRide = (): void => {
        cancelAnimationFrame(rideFrame);
        isRiding = false;
    };

    // Follows the route through the stops in between.
    const driveTo = (trip: Trip, step: number): void => {
        stopRide();
        const count = trip.stops.length;
        // Back at the start of a loop, an early stop is nearer the way the trip began.
        if (trip.loop && position === count && step <= count / 2) position = 0;
        const from = position;
        const distance = Math.abs(step - from);
        if (isStill || distance === 0) {
            position = step;
            draw();
            return;
        }
        isDrivingBack = step < from;
        isRiding = true;
        const duration = Math.min(4200, 700 + distance * 650);
        const started = performance.now();
        const advance = (now: number): void => {
            const t = Math.max(0, Math.min(1, (now - started) / duration));
            const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
            position = t === 1 ? step : from + (step - from) * eased;
            isRiding = t < 1;
            draw();
            if (isRiding) rideFrame = requestAnimationFrame(advance);
        };
        rideFrame = requestAnimationFrame(advance);
    };

    const loadForState = (): void => {
        if (state.trip || state.view === 'norway') void loadDetail('norway');
        else if (state.view === 'belgium') void loadDetail('belgium');
    };

    const targetOf = (): Camera =>
        cameraFor(
            state.view,
            content.places.find(({ id }) => id === state.selected),
            openTrip(),
        );

    const setState = (next: GlobeState, isFromMap: boolean): void => {
        const previous = state;
        state = next;
        if (next.selected || next.trip) pickCount += 1;
        setTurning(false);
        loadForState();

        const trip = openTrip();
        if (trip) {
            const isNew = previous.trip !== state.trip;
            if (isNew) {
                stopRide();
                position = state.step;
                isDrivingBack = false;
                car = null;
            } else {
                driveTo(trip, state.step);
            }
            // After a drag the car may be out of sight.
            if (isNew || (!isFromMap && !flightFrame && !isAt(camera, trip.camera))) flyTo(trip.camera);
            return;
        }

        stopRide();
        if (isFromMap && previous.view === state.view && previous.trip === null) {
            draw();
            return;
        }
        flyTo(targetOf(), () => {
            if (state.view !== 'globe' || isStill) return;
            // A moment of rest before it starts to turn.
            turnDelay = window.setTimeout(() => setTurning(true), 200);
        });
    };

    const moveBy = (from: Camera, dx: number, dy: number): void => {
        const { clientWidth: width, clientHeight: height } = canvas;
        const degrees = degreesPerRadian / radiusOf(width, height, camera.zoom);
        const longitude = from.at[0] - (dx * degrees) / Math.max(0.35, Math.cos(from.at[1] / degreesPerRadian));
        const latitude = Math.max(-maxLatitude, Math.min(maxLatitude, from.at[1] + dy * degrees));
        camera = { at: [longitude, latitude], zoom: camera.zoom };
        draw();
    };

    const pickAt = (clientX: number, clientY: number): void => {
        const box = canvas.getBoundingClientRect();
        const x = clientX - box.left;
        const y = clientY - box.top;
        const [nearest] = pins
            .map((pin) => ({ pin, distance: Math.hypot(pin.x - x, pin.y - y) }))
            .toSorted((a, b) => a.distance - b.distance);
        // A pin wins from a trip's line only when it is hit well.
        if (!nearest || nearest.distance > 10) {
            const hit = drawnTrips.find(
                ({ line, name }) =>
                    line.some((point) => Math.hypot(point[0] - x, point[1] - y) < 14) ||
                    (name &&
                        x > name.box.left - 6 &&
                        x < name.box.right + 6 &&
                        y > name.box.top - 8 &&
                        y < name.box.bottom + 8),
            );
            if (hit) {
                onTripStep(hit.id, 0);
                return;
            }
        }
        if (!nearest || nearest.distance > 22) return;
        const { place, stop } = nearest.pin;
        if (stop !== null && state.trip) onTripStep(state.trip, stop);
        else if (place) onPick(place.id);
    };

    let drag: { x: number; y: number; from: Camera; isMoving: boolean } | null = null;
    canvas.addEventListener(
        'pointerdown',
        (event) => {
            if (event.button !== 0 || !event.isPrimary) return;
            setTurning(false);
            drag = { x: event.clientX, y: event.clientY, from: camera, isMoving: false };
        },
        { signal },
    );
    // On the window, so a drag goes on outside the map.
    window.addEventListener(
        'pointermove',
        (event) => {
            // Taking over halfway a flight would leave the map at a zoom no view has.
            if (!drag || !event.isPrimary || flightFrame) return;
            const dx = event.clientX - drag.x;
            // Up and down on a touch screen scrolls the page.
            const dy = event.pointerType === 'touch' ? 0 : event.clientY - drag.y;
            if (!drag.isMoving && Math.hypot(dx, dy) <= dragThreshold) return;
            if (!drag.isMoving) drag = { ...drag, from: camera, isMoving: true };
            moveBy(drag.from, dx, dy);
        },
        { signal },
    );
    window.addEventListener(
        'pointerup',
        (event) => {
            if (!drag || !event.isPrimary) return;
            const isTap = Math.hypot(event.clientX - drag.x, event.clientY - drag.y) <= dragThreshold && !drag.isMoving;
            drag = null;
            if (isTap) pickAt(event.clientX, event.clientY);
        },
        { signal },
    );
    window.addEventListener('pointercancel', () => (drag = null), { signal });
    canvas.addEventListener(
        'keydown',
        (event) => {
            const move = keyMoves[event.key];
            if (!move || event.ctrlKey || event.metaKey || event.altKey) return;
            event.preventDefault();
            if (flightFrame) return;
            setTurning(false);
            moveBy(camera, move[0], move[1]);
        },
        { signal },
    );

    const onScreen = new IntersectionObserver((entries) => {
        isOnScreen = entries.at(-1)?.isIntersecting ?? false;
        glow.setOnScreen(isOnScreen);
        if (isOnScreen) turn();
        else {
            cancelAnimationFrame(turnFrame);
            turnFrame = 0;
        }
    });
    onScreen.observe(canvas);
    const resizing = new ResizeObserver(draw);
    resizing.observe(canvas);
    // The names are drawn once with whatever font there is; Inter arrives later, some letters even later.
    document.fonts.addEventListener('loadingdone', draw, { signal });

    camera = targetOf();
    glow.setStill(isStill);
    glow.setColour(colours.accent);
    loadForState();
    draw();
    if (state.view === 'globe' && !state.trip && !isStill) setTurning(true);
    // Only now: a map that failed to start may not take the focus.
    canvas.tabIndex = 0;

    return {
        setState,
        setContent(next) {
            content = next;
            draw();
        },
        setStill(next) {
            isStill = next;
            glow.setStill(next);
            if (next) setTurning(false);
        },
        setTurning,
        readColours() {
            colours = readColours(stage);
            glow.setColour(colours.accent);
            draw();
        },
        destroy() {
            listening.abort();
            onScreen.disconnect();
            resizing.disconnect();
            clearTimeout(turnDelay);
            for (const frame of [flightFrame, rideFrame, turnFrame]) cancelAnimationFrame(frame);
            glow.destroy();
            overlay.remove();
            canvas.removeAttribute('tabindex');
        },
    };
};

import { geoDistance } from 'd3-geo';

import { currentHome } from '../../content/places';
import type { Coordinates, Place, StopId, Trip, TripId } from '../../content/places';
import { closeZoom, hasCloseView, projectionOf, radiusOf, views } from './camera';
import type { Camera } from './camera';
import { drawCar, drawCross } from './car';
import type { Colours } from './colours';
import type { GlobeProps } from './GlobeProps';
import { placeLabels, placeTripName } from './labels';
import type { PlacedTripName, Point } from './labels';
import { dashesOf, drivenAt, legSteps, pointOnRoute } from './route';
import type { Dash, Route } from './route';

export type MapContent = Pick<GlobeProps, 'places' | 'trips' | 'names'> & { tripNames: Record<TripId, string> };

export type Pin = {
    id: StopId;
    x: number;
    y: number;
    // Null for a stop that only belongs to the open trip.
    place: Place | null;
    // The step of the open trip.
    stop: number | null;
};

export type DrawnTrip = { id: TripId; line: Point[]; name: PlacedTripName | null };

export type Scene = {
    camera: Camera;
    width: number;
    height: number;
    colours: Colours;
    content: MapContent;
    routeOf: (trip: Trip) => Route;
    selected: StopId | null;
    // `position` is in legs from the first stop, so 1.5 is halfway the second leg.
    ride: { trip: Trip; step: number; position: number; isRiding: boolean } | null;
    // Turned by the caller, which knows how it stood the last time.
    carAngle: (towards: Point) => number;
};

type RankedPin = Pin & {
    rank: number;
    // To the nearest other pin.
    space: number;
    isLived: boolean;
    isActive: boolean;
    // Seen from a continent, in a country with a view of its own. There these places get out of the way of the others.
    isInOtherView: boolean;
};

const isSmall = ({ width }: Scene): boolean => width < 500;

// The stops of the open trip are on the map, instead of being a line between two pins.
const isNear = ({ ride, camera }: Scene): boolean => ride !== null && camera.zoom > closeZoom;

const isAtEnd = ({ trip, step }: NonNullable<Scene['ride']>): boolean =>
    step >= trip.stops.length - (trip.loop ? 0 : 1);

const projector = ({ camera, width, height }: Scene): ((at: Coordinates) => Point) => {
    const projection = projectionOf(camera, width, height);
    return (at) => projection(at) ?? [Number.NaN, Number.NaN];
};

const rankedPins = (scene: Scene): RankedPin[] => {
    const { camera, width, height, content, selected, ride } = scene;
    const project = projector(scene);
    const stops = ride && isNear(scene) ? ride.trip.stops : [];
    const active = ride && stops.length ? stops[ride.step % stops.length].id : selected;
    const stopIds = new Set(stops.map(({ id }) => id));
    const reach = camera.zoom > closeZoom ? 0.2 : 1.52;

    const points = [
        ...stops.map(({ id, at }, stop) => ({ id, at, stop, place: null })),
        ...content.places
            .filter(({ id }) => !stopIds.has(id))
            .map((place) => ({ id: place.id, at: place.at, stop: null, place })),
    ];
    const seen = points
        .filter(({ at }) => geoDistance(at, camera.at) < reach)
        .map(({ id, at, stop, place }): Pin => {
            const [x, y] = project(at);
            return { id, x, y, stop, place };
        })
        .filter(({ x, y }) => x > 0 && x < width && y > 0 && y < height);

    const isInOtherView = ({ id, place }: Pin): boolean =>
        place !== null && !place.lived && id !== active && camera.zoom < 5 && hasCloseView(place.region);
    const rankOf = (pin: Pin): number => {
        if (pin.id === active) return 0;
        if (pin.stop !== null || pin.place?.lived) return 1;
        if (pin.place?.photo) return 2;
        return isInOtherView(pin) ? 4 : 3;
    };
    const spaceAround = (pin: Pin): number =>
        Math.min(40, ...seen.filter((other) => other !== pin).map(({ x, y }) => Math.hypot(x - pin.x, y - pin.y)));
    return seen
        .map((pin) => ({
            ...pin,
            rank: rankOf(pin),
            space: spaceAround(pin),
            isLived: Boolean(pin.place?.lived),
            isActive: pin.id === active,
            isInOtherView: isInOtherView(pin),
        }))
        .toSorted((a, b) => a.rank - b.rank || (stops.length ? 0 : a.space - b.space));
};

const drawDashes = (context: CanvasRenderingContext2D, dashes: Dash[], colour: string, width: number): void => {
    context.save();
    context.lineCap = 'round';
    context.strokeStyle = colour;
    for (const { start, middle, end, width: factor } of dashes) {
        context.beginPath();
        context.moveTo(start[0], start[1]);
        // The control point that makes the curve pass through the middle.
        context.quadraticCurveTo(
            middle[0] * 2 - (start[0] + end[0]) / 2,
            middle[1] * 2 - (start[1] + end[1]) / 2,
            end[0],
            end[1],
        );
        context.lineWidth = width * factor;
        context.stroke();
    }
    context.restore();
};

const weightOf = ({ isActive, isLived }: RankedPin): number => (isActive || isLived ? 650 : 500);

/** Draws the pins, names, routes and the car, and tells what lies where for the pointer and the glow. */
export const paintOverlay = (
    context: CanvasRenderingContext2D,
    scene: Scene,
): { pins: Pin[]; trips: DrawnTrip[]; lit: { pin: Pin; scale: number } | null } => {
    const { camera, width, height, colours, content, ride } = scene;
    const { zoom } = camera;
    const small = isSmall(scene);
    const near = isNear(scene);
    // Past the whole globe there is room for names.
    const wide = zoom > 2;
    const project = projector(scene);
    const pinRadius = wide ? 4.5 : 3.5;
    const pins = rankedPins(scene);
    const fontSize = small ? 12 : 13;
    const fontOf = (weight: number): string => `${weight} ${fontSize}px 'Inter Variable', system-ui, sans-serif`;

    context.clearRect(0, 0, width, height);

    const drawText = (text: string, x: number, y: number, colour: string): void => {
        context.strokeStyle = colours.sea;
        context.lineWidth = 4;
        context.strokeText(text, x, y);
        context.fillStyle = colour;
        context.fillText(text, x, y);
    };

    const drawRide = (): { x: number; y: number; angle: number; line: Point[] } | null => {
        if (!ride || !near) return null;
        const route = scene.routeOf(ride.trip);
        const legs = route.legs.map((leg) => leg.map(project));
        const driven = drivenAt(route, ride.position);
        const dashes = dashesOf(route, project, {
            radius: radiusOf(width, height, ride.trip.camera.zoom),
            spacing: small ? 12 : 17,
        });
        drawDashes(
            context,
            dashes.filter(({ at }) => at > driven),
            colours.ahead,
            small ? 2.6 : 3.4,
        );
        drawDashes(
            context,
            dashes.filter(({ at }) => at <= driven),
            colours.accent,
            small ? 3 : 4,
        );
        const { leg, index, rest } = pointOnRoute(route, ride.position);
        const [from, to] = [legs[leg][index], legs[leg][index + 1]];
        const [behind, ahead] = [legs[leg][Math.max(0, index - 1)], legs[leg][Math.min(legSteps, index + 2)]];
        return {
            x: from[0] + (to[0] - from[0]) * rest,
            y: from[1] + (to[1] - from[1]) * rest,
            angle: scene.carAngle([ahead[0] - behind[0], ahead[1] - behind[1]]),
            line: legs.flatMap((points) => points.filter((_, i) => i % 2 === 0)),
        };
    };

    // The trips from further out: a thin line each, that opens the trip.
    const drawTripLines = (): { trip: Trip; line: Point[] }[] => {
        if (near || zoom <= 5) return [];
        return content.trips
            .filter((trip) => geoDistance(trip.camera.at, camera.at) < 0.3)
            .map((trip) => {
                const route = scene.routeOf(trip);
                const dashes = dashesOf(route, project, {
                    radius: radiusOf(width, height, views.norway.zoom),
                    spacing: small ? 5 : 7,
                });
                drawDashes(context, dashes, colours.accent, small ? 1.6 : 2);
                return {
                    trip,
                    line: route.legs
                        .flat()
                        .filter((_, i) => i % 4 === 0)
                        .map(project),
                };
            });
    };

    // Too close together for names: small dots.
    const isTight = ({ rank, space }: RankedPin): boolean => wide && rank === 4 && space < 20;

    const drawPin = (pin: RankedPin): void => {
        const { x, y, isActive, isLived } = pin;
        const tight = isTight(pin);
        const isSelected = isActive && !near;
        const radius = tight ? 2.5 : pinRadius + (isSelected ? 3 : isLived || isActive ? 2 : 0);
        const dot = (size: number, colour: string): void => {
            context.beginPath();
            context.arc(x, y, size, 0, 2 * Math.PI);
            context.fillStyle = colour;
            context.fill();
        };
        const isQuiet = isLived || (near && (ride?.isRiding || !isActive));
        dot(radius + (tight ? 0.75 : 1.5), colours.sea);
        dot(radius, isQuiet ? colours.text : colours.accent);
        if (isSelected || isLived) dot(radius / 2.6, colours.sea);
    };

    const drawPins = (): void => {
        const activeStop = ride && ride.step % ride.trip.stops.length;
        const next = ride && (ride.isRiding ? activeStop : (ride.step + 1) % ride.trip.stops.length);
        const crossed = near && ride && (ride.isRiding || !isAtEnd(ride)) ? next : null;
        // At a stop the car stands in for the pin.
        const parked = near && ride?.trip.vehicle && !ride.isRiding ? activeStop : null;
        // The most important last, so it lies on top.
        for (const pin of pins.toReversed()) {
            if (pin.stop !== null && pin.stop === parked) continue;
            if (pin.stop !== null && pin.stop === crossed) {
                const { x, y } = pin;
                drawCross(context, { x, y, colour: colours.accent, edge: colours.sea, scale: small ? 0.85 : 1 });
            } else {
                drawPin(pin);
            }
        }
    };

    const car = drawRide();
    const tripLines = drawTripLines();
    drawPins();

    context.textBaseline = 'middle';
    context.lineJoin = 'round';
    const { labels, taken } = placeLabels(
        pins.map((pin) => {
            context.font = fontOf(weightOf(pin));
            return {
                x: pin.x,
                y: pin.y,
                width: context.measureText(content.names[pin.id]).width,
                isNamed: (wide || pin.isLived || pin.isActive) && !isTight(pin),
                isMinor: isTight(pin),
                canStandOff: !pin.isInOtherView,
            };
        }),
        {
            width,
            height,
            pinRadius,
            lines: car ? car.line : tripLines.flatMap(({ line }) => line),
            hasCar: near,
        },
    );
    for (const { index, x, y, line } of labels) {
        const pin = pins[index];
        if (line) {
            context.beginPath();
            context.moveTo(line.from[0], line.from[1]);
            context.lineTo(line.to[0], line.to[1]);
            context.strokeStyle = colours.text;
            context.lineWidth = 1;
            context.stroke();
        }
        context.font = fontOf(weightOf(pin));
        drawText(content.names[pin.id], x, y, colours.text);
    }

    context.font = fontOf(500);
    const trips = tripLines.map(({ trip, line }): DrawnTrip => {
        const text = content.tripNames[trip.id];
        const name = placeTripName(line, context.measureText(text).width, width, taken);
        if (name) drawText(text, name.x, name.y, colours.accent);
        return { id: trip.id, line, name };
    });

    if (car && ride?.trip.vehicle === 'car') {
        const { x, y, angle } = car;
        drawCar(context, { x, y, angle, colour: colours.accent, edge: colours.sea, scale: small ? 1 : 1.15 });
    } else if (car && ride?.isRiding) {
        context.beginPath();
        context.arc(car.x, car.y, 6, 0, 2 * Math.PI);
        context.fillStyle = colours.accent;
        context.strokeStyle = colours.sea;
        context.lineWidth = 3;
        context.stroke();
        context.fill();
    }

    const lit = pins.find(({ id, isActive }) => isActive || (!near && !scene.selected && id === currentHome));
    const isDark = ride && (!near || ride.isRiding);
    const farScale = wide ? 1 : 0.6;
    const nearScale = small ? 0.45 : 0.6;
    return { pins, trips, lit: lit && !isDark ? { pin: lit, scale: near ? nearScale : farScale } : null };
};

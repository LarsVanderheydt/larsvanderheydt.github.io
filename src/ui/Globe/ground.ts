import { geoGraticule10, geoPath } from 'd3-geo';
import type { GeoPermissibleObjects } from 'd3-geo';

import { closeZoom, projectionOf } from './camera';
import type { Camera } from './camera';
import type { Colours } from './colours';
import type { DetailPiece, WorldMap } from './decode';

type Ground = {
    camera: Camera;
    width: number;
    height: number;
    colours: Colours;
    world: WorldMap;
    // `arrivalZoom`, the zoom of the view, is set for the country that view is about.
    pieces: (DetailPiece & { arrivalZoom?: number })[];
};

const graticule = geoGraticule10();

/** The part under the pins: sea, land and borders. */
export const paintGround = (context: CanvasRenderingContext2D, ground: Ground): void => {
    const { camera, width, height, colours, world, pieces } = ground;
    const path = geoPath(projectionOf(camera, width, height), context);
    const isClose = camera.zoom > closeZoom;

    const fill = (shape: GeoPermissibleObjects, colour: string): void => {
        context.beginPath();
        path(shape);
        context.fillStyle = colour;
        context.fill();
    };
    const stroke = (shape: GeoPermissibleObjects, colour: string, lineWidth: number): void => {
        context.beginPath();
        path(shape);
        context.strokeStyle = colour;
        context.lineWidth = lineWidth;
        context.stroke();
    };

    context.clearRect(0, 0, width, height);
    if (isClose) {
        context.fillStyle = colours.sea;
        context.fillRect(0, 0, width, height);
    } else {
        fill({ type: 'Sphere' }, colours.sea);
    }
    stroke(graticule, colours.grid, 1);
    fill(world.land, colours.land);
    if (camera.zoom > 1.6) stroke(world.borders, colours.sea, 1);

    for (const { sea, land, country, borders, from, arrivalZoom } of pieces) {
        if (camera.zoom <= from) continue;
        fill(sea, colours.sea);
        context.save();
        context.clip();
        stroke(graticule, colours.grid, 1);
        context.restore();
        fill(land, colours.land);
        stroke(land, colours.land, 1);
        if (country && arrivalZoom) {
            // Gets darker on the way in, and only on land: its own outline is a little coarser than the coast.
            const strength = Math.max(0, Math.min(1, (camera.zoom - from) / (arrivalZoom - from)));
            context.save();
            context.beginPath();
            path(land);
            context.clip();
            context.globalAlpha = strength;
            fill(country, colours.country);
            if (strength === 1) stroke(country, colours.country, 2);
            context.restore();
        }
        stroke(borders, colours.sea, isClose ? 2 : 1.25);
    }
};

/* oxlint-disable unicorn/no-array-fill-with-reference-type -- these fill a canvas path, not an array */

// The car from above with its nose to the right, centred on 0,0 so it sits on the line and turns around its middle.
const body = new Path2D('M-11.5-3.8Q-11.5-6.2-9-6.2H6.5Q11-6 11.9-3Q12.3 0 11.9 3Q11 6 6.5 6.2H-9Q-11.5 6.2-11.5 3.8Z');
const mirrors = new Path2D('M2.6-6 1.4-8H3.4L4.6-6ZM2.6 6 1.4 8H3.4L4.6 6Z');
const glass = new Path2D(
    'M2.4-4.9Q5.6-4.6 6-3.6Q6.6 0 6 3.6Q5.6 4.6 2.4 4.9Q3.4 0 2.4-4.9ZM-7.2-4.7Q-9-4.4-9.2-3.6V3.6Q-9 4.4-7.2 4.7Q-7.7 0-7.2-4.7Z',
);
const lights = new Path2D('M9.2-5.1 11.2-4.1 11.4-2.4 9.9-3ZM9.2 5.1 11.2 4.1 11.4 2.4 9.9 3Z');

type Paint = { x: number; y: number; colour: string; edge: string };

export const drawCar = (
    context: CanvasRenderingContext2D,
    { x, y, colour, edge, angle, scale }: Paint & { angle: number; scale: number },
): void => {
    context.save();
    context.translate(x, y);
    context.rotate(angle);
    context.scale(scale, scale);
    context.lineJoin = 'round';
    context.strokeStyle = edge;
    context.lineWidth = 4;
    context.stroke(body);
    context.stroke(mirrors);
    context.fillStyle = colour;
    context.fill(mirrors);
    context.fill(body);
    context.fillStyle = edge;
    context.fill(glass);
    context.fill(lights);
    context.restore();
};

/** The hand-drawn X on the next stop. */
export const drawCross = (
    context: CanvasRenderingContext2D,
    { x, y, colour, edge, scale }: Paint & { scale: number },
): void => {
    context.save();
    context.translate(x, y);
    context.scale(scale, scale);
    context.lineCap = 'round';
    for (const [stroke, width] of [[edge, 8] as const, [colour, 3.6] as const]) {
        context.strokeStyle = stroke;
        context.lineWidth = width;
        context.beginPath();
        context.moveTo(-6.5, -5.5);
        context.quadraticCurveTo(-0.5, -1, 6, 6.5);
        context.moveTo(6.5, -6.5);
        context.quadraticCurveTo(0.5, 0.5, -6, 5.8);
        context.stroke();
    }
    context.restore();
};

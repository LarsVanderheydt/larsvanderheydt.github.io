// The light on the active place: a small WebGL canvas that moves along with the pin, between the map and the pins.

const size = 200;

const vertexShader = 'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}';

// A halo, turning rays and one streak; the ring spreads out once when the light lands on a new place.
const fragmentShader = `precision highp float;
varying vec2 v;
uniform float time, age, flare;
uniform vec3 colour;
void main() {
    vec2 p = v * ${size / 2}.;
    float r = length(p), a = atan(p.y, p.x);
    float halo = .62 * exp(-r / 13.) + .2 * exp(-r * r / 900.);
    float w = .5 + .5 * sin(a * 7. + time * .35 + 1.6 * sin(a * 3. - time * .5));
    float rays = pow(w, 5.) * exp(-r / (24. + 14. * flare)) * (.75 + .35 * flare) * (.8 + .2 * sin(time * 1.3 + a * 2.));
    float k = .35 + .12 * sin(time * .3);
    vec2 q = vec2(cos(k) * p.x + sin(k) * p.y, cos(k) * p.y - sin(k) * p.x);
    float streak = exp(-abs(q.y) / 1.3) * exp(-abs(q.x) / 26.) * .7;
    float ring = age < 1. ? exp(-abs(r - 8. - age * 70.) / 2.2) * (1. - age) * (1. - age) * .8 : 0.;
    float alpha = clamp(halo + rays + streak + ring, 0., .9) * (1. - smoothstep(${size / 2 - 24}., ${size / 2}., r));
    gl_FragColor = vec4(colour * alpha, alpha);
}`;

// Motion that starts by itself may last five seconds at most, or it needs a pause button (WCAG 2.2.2).
export const restAfter = 4500;

/** The light so many milliseconds after it landed. It slows down to the frame it rests on, so it stops without a jump. */
export const glowAt = (elapsed: number): { time: number; age: number; flare: number } => {
    const left = (1 - Math.max(0, Math.min(1, elapsed / restAfter))) ** 3;
    return {
        // What the rays and the streak turn with.
        time: 2 - 4 * left,
        age: Math.max(0, Math.min(1, elapsed / 1100)),
        flare: left * Math.max(0, Math.min(1, elapsed / 250)),
    };
};

export type Glow = {
    /** Moves the light to a pin, or puts it out. A new `key` lets it flare again. */
    moveTo: (target: { key: string; x: number; y: number; scale: number; opacity: number } | null) => void;
    setColour: (colour: string) => void;
    setStill: (isStill: boolean) => void;
    setOnScreen: (isOnScreen: boolean) => void;
    destroy: () => void;
};

// Without WebGL the pins still show, only without the light.
const noGlow: Glow = {
    moveTo: () => {},
    setColour: () => {},
    setStill: () => {},
    setOnScreen: () => {},
    destroy: () => {},
};

const buildProgram = (gl: WebGLRenderingContext): WebGLProgram | null => {
    const program = gl.createProgram();
    const shaders: [number, string][] = [
        [gl.VERTEX_SHADER, vertexShader],
        [gl.FRAGMENT_SHADER, fragmentShader],
    ];
    for (const [type, source] of shaders) {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
};

// CSS colours can be written in ways WebGL cannot read, so one painted pixel does the conversion.
const toRgb = (colour: string): [number, number, number] => {
    const context = document.createElement('canvas').getContext('2d');
    if (!context) return [0, 0, 0];
    context.fillStyle = colour;
    context.fillRect(0, 0, 1, 1);
    const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
    return [red / 255, green / 255, blue / 255];
};

export const createGlow = (stage: HTMLElement): Glow => {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true });
    const program = gl && buildProgram(gl);
    if (!gl || !program) return noGlow;

    canvas.setAttribute('aria-hidden', 'true');
    canvas.className = 'globe__glow';
    canvas.width = size * Math.min(devicePixelRatio, 2);
    canvas.height = canvas.width;
    stage.append(canvas);

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const [time, age, flare, colour] = ['time', 'age', 'flare', 'colour'].map((name) =>
        gl.getUniformLocation(program, name),
    );

    let isLit = false;
    let isStill = false;
    let isOnScreen = false;
    // Null until the light is first seen in its place.
    let landed: number | null = null;
    let key = '';
    let frame = 0;

    const paint = (now: number): void => {
        frame = 0;
        if (!isLit || !isOnScreen) return;
        landed ??= now;
        const elapsed = isStill ? restAfter : now - landed;
        const light = glowAt(elapsed);
        gl.uniform1f(time, light.time);
        gl.uniform1f(age, light.age);
        gl.uniform1f(flare, light.flare);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (elapsed < restAfter) frame = requestAnimationFrame(paint);
    };
    const wake = (): void => {
        if (!frame) frame = requestAnimationFrame(paint);
    };

    return {
        moveTo(target) {
            isLit = target !== null;
            canvas.style.visibility = isLit ? 'visible' : 'hidden';
            if (!target) return;
            if (target.key !== key) {
                key = target.key;
                landed = null;
            }
            canvas.style.opacity = String(target.opacity);
            canvas.style.transform = `translate(${target.x - size / 2}px, ${target.y - size / 2}px) scale(${target.scale})`;
            wake();
        },
        setColour(value) {
            gl.uniform3f(colour, ...toRgb(value));
            wake();
        },
        setStill(value) {
            isStill = value;
            wake();
        },
        setOnScreen(value) {
            isOnScreen = value;
            wake();
        },
        destroy() {
            cancelAnimationFrame(frame);
            canvas.remove();
            // Browsers keep only a few contexts alive, and a removed canvas holds on to its own.
            gl.getExtension('WEBGL_lose_context')?.loseContext();
        },
    };
};

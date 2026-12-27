import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, fn, spyOn, waitFor } from 'storybook/test';

import { cvs } from '../../content/cv';
import { places, trips } from '../../content/places';
import type { Coordinates, GlobeView, PlaceId, TripId } from '../../content/places';
import { useCv } from '../../i18n/CvContext';
import { useTheme } from '../../theme/useTheme';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import { cameraFor, projectionOf } from './camera';
import type { Camera } from './camera';
import { Globe } from './Globe';
import type { GlobeState } from './GlobeProps';
import { mapFiles } from './mapFiles';

type Args = {
    start: GlobeState;
    onPick: (place: PlaceId) => void;
    onTripStep: (trip: TripId, step: number) => void;
    onView: (view: GlobeView) => void;
};

const regionOf = (id: PlaceId): GlobeView => places.find((place) => place.id === id)?.region ?? 'europe';

// Stands in for the page: it owns the state, and its list picks a place.
function Page({ start, onPick, onTripStep, onView }: Args) {
    const { about } = useCv();
    const { theme, toggle } = useTheme();
    const [state, setState] = useState(start);

    const show = (place: PlaceId, view: GlobeView): void => setState({ view, selected: place, trip: null, step: 0 });

    return (
        <div style={{ width: 'min(100%, 42.5rem)', padding: '1.25rem' }}>
            <Globe
                places={places}
                trips={trips}
                names={about.names}
                labels={about.globe}
                theme={theme}
                state={state}
                onPick={(place) => {
                    onPick(place);
                    show(place, state.view === 'globe' || state.trip ? regionOf(place) : state.view);
                }}
                onTripStep={(trip, step) => {
                    onTripStep(trip, step);
                    setState({ ...state, selected: null, trip, step });
                }}
                onView={(view) => {
                    onView(view);
                    setState({ view, selected: null, trip: null, step: 0 });
                }}
            >
                {state.selected && <p style={{ marginTop: '0.5rem' }}>{about.names[state.selected]}</p>}
            </Globe>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                {(['bruges', 'miami'] as const).map((place) => (
                    <button key={place} type="button" onClick={() => show(place, regionOf(place))}>
                        {about.names[place]}
                    </button>
                ))}
                <ThemeToggle theme={theme} onToggle={toggle} />
            </div>
        </div>
    );
}

const at = (view: GlobeView): GlobeState => ({ view, selected: null, trip: null, step: 0 });
const onTrip = (trip: TripId, step: number): GlobeState => ({ view: 'norway', selected: null, trip, step });

const meta: Meta<typeof Page> = {
    title: 'UI/Globe',
    component: Page,
    parameters: { layout: 'fullscreen' },
    args: { start: at('europe'), onPick: fn(), onTripStep: fn(), onView: fn() },
    // The theme of the toolbar only counts for a new page.
    render: (args, { globals }) => <Page key={String(globals.theme)} {...args} />,
};
export default meta;

type Story = StoryObj<typeof Page>;

type Canvas = Parameters<NonNullable<Story['play']>>[0]['canvas'];
type User = Parameters<NonNullable<Story['play']>>[0]['userEvent'];

const { globe: labels, names } = cvs.en.about;

const mapOf = (canvas: Canvas): HTMLCanvasElement =>
    canvas.getByRole<HTMLCanvasElement>('application', { name: labels.canvas });

// The engine makes the map focusable once it runs.
const loaded = async (canvas: Canvas): Promise<HTMLCanvasElement> => {
    const map = mapOf(canvas);
    await waitFor(() => expect(map).toHaveAttribute('tabindex', '0'), { timeout: 5000 });
    return map;
};

const pixels = (map: HTMLCanvasElement): string => map.toDataURL();

// Where a point lies in the window, seen from that camera.
const positionOf = (
    map: HTMLCanvasElement,
    camera: Camera,
    point: Coordinates,
): { clientX: number; clientY: number } => {
    const { left, top } = map.getBoundingClientRect();
    const [x, y] = projectionOf(camera, map.clientWidth, map.clientHeight)(point) ?? [0, 0];
    return { clientX: left + x, clientY: top + y };
};

const tap = (user: User, target: HTMLElement, coords: { clientX: number; clientY: number }): Promise<void> =>
    user.pointer([
        { keys: '[MouseLeft>]', target, coords },
        { keys: '[/MouseLeft]', target, coords },
    ]);

const placeAt = (id: PlaceId): Coordinates => places.find((place) => place.id === id)?.at ?? [0, 0];

// From a pin, which then follows the pointer and lies under it at the end.
const dragBy = (user: User, target: HTMLCanvasElement, dx: number): Promise<void> => {
    const { clientX, clientY } = positionOf(target, cameraFor('europe', undefined, undefined), placeAt('prague'));
    return user.pointer([
        { keys: '[MouseLeft>]', target, coords: { clientX, clientY } },
        { target, coords: { clientX: clientX + dx, clientY } },
        { keys: '[/MouseLeft]', target, coords: { clientX: clientX + dx, clientY } },
    ]);
};

const withReducedMotion = (): void => {
    const matchMedia = window.matchMedia.bind(window);
    // Only the outcome is replaced: listeners go to a query that never changes.
    spyOn(window, 'matchMedia').mockImplementation((query) =>
        matchMedia(query.includes('prefers-reduced-motion') ? 'all' : query),
    );
};

const showsView = (view: GlobeView): Story['play'] =>
    async function showView({ canvas }) {
        await loaded(canvas);
        await expect(canvas.getByRole('button', { name: labels.views[view] })).toHaveAttribute('aria-pressed', 'true');
        await expect(canvas.getAllByRole('button', { pressed: true })).toHaveLength(1);
    };

export const Europe: Story = {
    play: async (context) => {
        await showsView('europe')?.(context);
        await expect(context.canvas.getByText('Drag to turn the globe. 2 places are outside Europe.')).toBeVisible();
    },
};

export const Norway: Story = { args: { start: at('norway') }, play: showsView('norway') };
export const Belgium: Story = { args: { start: at('belgium') }, play: showsView('belgium') };
export const NorthAmerica: Story = { args: { start: at('america') }, play: showsView('america') };

export const WholeGlobe: Story = {
    args: { start: at('globe') },
    play: async (context) => {
        const { canvas, userEvent } = context;
        await showsView('globe')?.(context);
        const map = mapOf(canvas);

        const before = pixels(map);
        await waitFor(() => expect(pixels(map)).not.toBe(before));

        await userEvent.click(canvas.getByRole('button', { name: labels.pause }));
        const paused = pixels(map);
        await new Promise((resolve) => setTimeout(resolve, 200));
        await expect(pixels(map)).toBe(paused);

        await userEvent.click(canvas.getByRole('button', { name: labels.turn }));
        await waitFor(() => expect(pixels(map)).not.toBe(paused));
    },
};

export const RoadTrip: Story = {
    args: { start: onTrip('west', 2) },
    play: async ({ canvas }) => {
        await loaded(canvas);
        await expect(canvas.queryByRole('button', { pressed: true })).toBeNull();
        await expect(canvas.getByText('Gudvangen')).toBeVisible();
        await expect(canvas.getByText('stop 3 of 6')).toBeVisible();
        await expect(canvas.getByText(labels.notExact)).toBeVisible();
    },
};

export const KeepsNextInPlaceOnAPhone: Story = {
    args: { start: onTrip('west', 4) },
    globals: { viewport: { value: 'mobile1' } },
    play: async ({ canvas, userEvent }) => {
        await loaded(canvas);
        const next = canvas.getByRole('button', { name: labels.next });
        const { top } = next.getBoundingClientRect();
        // The longest name of the trip.
        await userEvent.click(next);
        await expect(canvas.getByText(names['tveit-camping'])).toBeVisible();
        await expect(next.getBoundingClientRect().top).toBe(top);
    },
};

export const SenjaTrip: Story = {
    args: { start: onTrip('senja', 0) },
    play: async ({ canvas }) => {
        await loaded(canvas);
        await expect(canvas.getByText('stop 1 of 2')).toBeVisible();
        await expect(canvas.getByRole('button', { name: labels.previous })).toHaveAttribute('aria-disabled', 'true');
    },
};

export const Dutch: Story = {
    globals: { lang: 'nl' },
    args: { start: at('belgium') },
    play: async ({ canvas }) => {
        await expect(canvas.getByRole('button', { name: 'België' })).toHaveAttribute('aria-pressed', 'true');
    },
};

export const PicksAPinAndKeepsTheView: Story = {
    // Without a flight, a map that moves has moved at once.
    beforeEach: withReducedMotion,
    play: async ({ canvas, userEvent, args }) => {
        const map = await loaded(canvas);
        const before = pixels(map);
        await tap(userEvent, map, positionOf(map, cameraFor('europe', undefined, undefined), placeAt('paris')));
        await expect(args.onPick).toHaveBeenCalledOnce();
        await expect(args.onPick).toHaveBeenCalledWith('paris');
        await expect(canvas.getByText(names.paris)).toBeVisible();
        await expect(canvas.queryByText(/Drag to turn/)).toBeNull();
        await expect(pixels(map)).toBe(before);
    },
};

export const PicksNothingInTheSea: Story = {
    play: async ({ canvas, userEvent, args }) => {
        const map = await loaded(canvas);
        await tap(userEvent, map, positionOf(map, cameraFor('europe', undefined, undefined), [-20, 47]));
        await expect(args.onPick).not.toHaveBeenCalled();
        await expect(args.onTripStep).not.toHaveBeenCalled();
        await expect(canvas.getByText(/Drag to turn/)).toBeVisible();
        await expect(canvas.getByRole('button', { name: labels.views.europe })).toHaveAttribute('aria-pressed', 'true');
    },
};

export const DragsWithoutPicking: Story = {
    play: async ({ canvas, userEvent, args }) => {
        const map = await loaded(canvas);
        const before = pixels(map);
        await dragBy(userEvent, map, 60);
        await expect(pixels(map)).not.toBe(before);
        await expect(args.onPick).not.toHaveBeenCalled();
        await expect(args.onView).not.toHaveBeenCalled();
    },
};

export const TurnsWithTheArrowKeys: Story = {
    play: async ({ canvas, userEvent }) => {
        const map = await loaded(canvas);
        await expect(map).toHaveAccessibleName(/arrow keys/);
        const before = pixels(map);
        map.focus();
        await userEvent.keyboard('{ArrowRight}');
        const moved = pixels(map);
        await expect(moved).not.toBe(before);
        await userEvent.keyboard('{ArrowUp}');
        await expect(pixels(map)).not.toBe(moved);
    },
};

export const ComesBackAfterADrag: Story = {
    beforeEach: withReducedMotion,
    play: async ({ canvas, userEvent }) => {
        const map = await loaded(canvas);
        const europe = canvas.getByRole('button', { name: labels.views.europe });
        const before = pixels(map);
        await dragBy(userEvent, map, 60);
        await expect(pixels(map)).not.toBe(before);
        // The view is pressed already; pressing it again is a new choice.
        await userEvent.click(europe);
        await waitFor(() => expect(pixels(map)).toBe(before));
    },
};

export const OpensATripFromItsLine: Story = {
    args: { start: at('norway') },
    play: async ({ canvas, userEvent, args }) => {
        const map = await loaded(canvas);
        // Kaupanger is a stop on the way, not a pin of its own.
        await tap(userEvent, map, positionOf(map, cameraFor('norway', undefined, undefined), [7.245, 61.1842]));
        await expect(args.onTripStep).toHaveBeenCalledOnce();
        await expect(args.onTripStep).toHaveBeenCalledWith('west', 0);
        await expect(canvas.getByText('stop 1 of 6')).toBeVisible();
    },
};

export const DrivesTheTripByKeyboard: Story = {
    args: { start: at('norway') },
    beforeEach: withReducedMotion,
    play: async ({ canvas, userEvent, args }) => {
        const map = await loaded(canvas);
        canvas.getByRole('button', { name: labels.openTrip.west }).focus();
        await userEvent.keyboard('{Enter}');
        const next = canvas.getByRole('button', { name: labels.next });
        // The button that opened the trip is gone, so the focus moves on.
        await waitFor(() => expect(next).toHaveFocus());

        await userEvent.keyboard('{Enter}{Enter}{Enter}{Enter}{Enter}{Enter}');
        await expect(args.onTripStep).toHaveBeenLastCalledWith('west', 6);
        await expect(canvas.getByText('Back in Bergen')).toBeVisible();
        await expect(canvas.getByText(labels.endOfTrip)).toBeVisible();
        await expect(next).toHaveAttribute('aria-disabled', 'true');

        await userEvent.keyboard('{Enter}');
        await expect(args.onTripStep).toHaveBeenCalledTimes(7);
        await expect(next).toHaveFocus();

        await tap(userEvent, map, positionOf(map, trips[0].camera, trips[0].stops[1].at));
        await expect(args.onTripStep).toHaveBeenLastCalledWith('west', 1);
        await userEvent.click(canvas.getByRole('button', { name: labels.views.europe }));
        await expect(canvas.queryByText(labels.notExact)).toBeNull();
    },
};

export const LoadsTheDetailWhenAViewNeedsIt: Story = {
    beforeEach: () => {
        spyOn(mapFiles, 'norway');
        spyOn(mapFiles, 'belgium');
    },
    play: async ({ canvas, userEvent }) => {
        await loaded(canvas);
        await userEvent.click(canvas.getByRole('button', { name: labels.views.america }));
        await expect(mapFiles.norway).not.toHaveBeenCalled();
        await expect(mapFiles.belgium).not.toHaveBeenCalled();
        await expect(canvas.getByRole('button', { name: labels.views.america })).toHaveAttribute(
            'aria-pressed',
            'true',
        );

        await userEvent.click(canvas.getByRole('button', { name: names.bruges }));
        await waitFor(() => expect(mapFiles.belgium).toHaveBeenCalledOnce());
        await expect(mapFiles.norway).not.toHaveBeenCalled();
        await expect(canvas.getByRole('button', { name: labels.views.belgium })).toHaveAttribute(
            'aria-pressed',
            'true',
        );
        await expect(canvas.getByText(names.bruges, { selector: 'p' })).toBeVisible();

        await userEvent.click(canvas.getByRole('button', { name: labels.views.norway }));
        await waitFor(() => expect(mapFiles.norway).toHaveBeenCalledOnce());
        await expect(canvas.getByRole('button', { name: labels.openTrip.senja })).toBeVisible();
    },
};

export const LoadsTheDetailForATrip: Story = {
    args: { start: onTrip('senja', 0) },
    beforeEach: () => {
        spyOn(mapFiles, 'norway');
        spyOn(mapFiles, 'belgium');
    },
    play: async ({ canvas }) => {
        await loaded(canvas);
        await waitFor(() => expect(mapFiles.norway).toHaveBeenCalledOnce());
        await expect(mapFiles.belgium).not.toHaveBeenCalled();
        await expect(canvas.getByText('stop 1 of 2')).toBeVisible();
        await expect(canvas.getByText(labels.notExact)).toBeVisible();
    },
};

export const KeepsTheCoarseMapWithoutTheDetail: Story = {
    args: { start: at('norway') },
    beforeEach: () => {
        spyOn(mapFiles, 'norway').mockRejectedValue(new Error('offline'));
    },
    play: async ({ canvas, userEvent }) => {
        const map = await loaded(canvas);
        await expect(map).toBeVisible();
        await userEvent.click(canvas.getByRole('button', { name: labels.openTrip.senja }));
        await expect(canvas.getByText('stop 1 of 2')).toBeVisible();
        // Asks again for the next choice that needs it.
        await waitFor(() => expect(mapFiles.norway).toHaveBeenCalledTimes(2));
    },
};

export const WorksWithoutTheMap: Story = {
    args: { start: onTrip('west', 0) },
    beforeEach: () => {
        spyOn(mapFiles, 'engine').mockRejectedValue(new Error('offline'));
    },
    play: async ({ canvas, userEvent, args }) => {
        await waitFor(() => expect(canvas.queryByRole('application', { name: labels.canvas })).toBeNull());
        await expect(canvas.queryByRole('button', { name: labels.views.europe })).toBeNull();
        await userEvent.click(canvas.getByRole('button', { name: labels.next }));
        await expect(args.onTripStep).toHaveBeenCalledOnce();
        await expect(args.onTripStep).toHaveBeenCalledWith('west', 1);
        await expect(canvas.getByText('Trolltunga')).toBeVisible();
        await userEvent.click(canvas.getByRole('button', { name: names.bruges }));
        await expect(canvas.getAllByText(names.bruges)).toHaveLength(2);
    },
};

export const StandsStillWithReducedMotion: Story = {
    args: { start: at('globe') },
    beforeEach: withReducedMotion,
    play: async ({ canvas, userEvent }) => {
        const map = await loaded(canvas);
        await expect(canvas.queryByRole('button', { name: labels.pause })).toBeNull();
        await expect(canvas.queryByRole('button', { name: labels.turn })).toBeNull();
        const before = pixels(map);
        await new Promise((resolve) => setTimeout(resolve, 200));
        await expect(pixels(map)).toBe(before);

        // Arrives at once, without a flight.
        await userEvent.click(canvas.getByRole('button', { name: labels.views.america }));
        const arrived = pixels(map);
        await expect(arrived).not.toBe(before);
        await new Promise((resolve) => setTimeout(resolve, 200));
        await expect(pixels(map)).toBe(arrived);
    },
};

export const FollowsTheTheme: Story = {
    beforeEach: () => () => localStorage.removeItem('theme'),
    play: async ({ canvas, userEvent }) => {
        const map = await loaded(canvas);
        const before = pixels(map);
        await userEvent.click(canvas.getByRole('button', { name: 'Light mode' }));
        await waitFor(() => expect(pixels(map)).not.toBe(before));
        await userEvent.click(canvas.getByRole('button', { name: 'Dark mode' }));
        await waitFor(() => expect(pixels(map)).toBe(before));
    },
};

// Every frame of the glow, as a picture. A WebGL canvas can only be read right after it was painted.
const glowFrames: string[] = [];

const settled = (frames: string[]): Promise<void> =>
    waitFor(
        async () => {
            const count = frames.length;
            await new Promise((resolve) => setTimeout(resolve, 300));
            await expect(frames).toHaveLength(count);
        },
        { timeout: 7000 },
    );

const recordGlow = (): (() => void) => {
    glowFrames.length = 0;
    const draw = WebGLRenderingContext.prototype.drawArrays;
    spyOn(WebGLRenderingContext.prototype, 'drawArrays').mockImplementation(function record(
        this: WebGLRenderingContext,
        ...args
    ) {
        draw.apply(this, args);
        glowFrames.push((this.canvas as HTMLCanvasElement).toDataURL());
    });
    return () => localStorage.removeItem('theme');
};

export const GlowsUntilItRests: Story = {
    beforeEach: recordGlow,
    play: async ({ canvas, canvasElement, userEvent }) => {
        const map = await loaded(canvas);
        const started = performance.now();
        await waitFor(() => expect(new Set(glowFrames).size).toBeGreaterThan(10));
        await settled(glowFrames);
        await expect(performance.now() - started).toBeLessThan(5500);
        await expect(canvasElement.querySelector('.globe__glow')).toBeVisible();
        const rest = glowFrames.at(-1);

        // A drag only moves the light along.
        glowFrames.length = 0;
        await dragBy(userEvent, map, 20);
        await settled(glowFrames);
        await expect(new Set(glowFrames)).toEqual(new Set([rest]));

        // Another theme gives it another colour, still at rest.
        glowFrames.length = 0;
        await userEvent.click(canvas.getByRole('button', { name: 'Light mode' }));
        await waitFor(() => expect(glowFrames.at(-1)).not.toBe(rest));
        await settled(glowFrames);
        await expect(new Set(glowFrames).size).toBe(1);
    },
};

export const FlaresForEveryPick: Story = {
    beforeEach: recordGlow,
    play: async ({ canvas, canvasElement, userEvent }) => {
        await loaded(canvas);
        const bruges = canvas.getByRole('button', { name: names.bruges });
        const pickAndRest = async (): Promise<string | undefined> => {
            glowFrames.length = 0;
            await userEvent.click(bruges);
            await waitFor(() => expect(new Set(glowFrames).size).toBeGreaterThan(10));
            await settled(glowFrames);
            return glowFrames.at(-1);
        };
        const rest = await pickAndRest();
        await expect(canvasElement.querySelector('.globe__glow')).toBeVisible();
        // The same place again is a new pick too.
        await expect(await pickAndRest()).toBe(rest);
        await expect(canvas.getByText(names.bruges, { selector: 'p' })).toBeVisible();
    },
};

export const ScrollsBackForAChoiceInTheList: Story = {
    beforeEach: withReducedMotion,
    decorators: [
        (Story) => (
            <div style={{ paddingBottom: '150vh' }}>
                <Story />
            </div>
        ),
    ],
    play: async ({ canvas, userEvent }) => {
        const map = await loaded(canvas);
        const miami = canvas.getByRole('button', { name: names.miami });
        miami.scrollIntoView({ block: 'start', behavior: 'instant' });
        await expect(map.getBoundingClientRect().bottom).toBeLessThan(0);
        await userEvent.click(miami);
        await waitFor(() => expect(map.getBoundingClientRect().top).toBeGreaterThanOrEqual(0));
    },
};

export const StopsWhenItLeavesThePage: Story = {
    args: { start: at('globe') },
    render: function Leaving(args) {
        const [isShown, setIsShown] = useState(true);
        return (
            <>
                <button type="button" onClick={() => setIsShown(false)}>
                    Leave
                </button>
                {isShown && <Page {...args} />}
            </>
        );
    },
    play: async ({ canvas, canvasElement, userEvent }) => {
        await loaded(canvas);
        const frames = spyOn(window, 'requestAnimationFrame');
        await waitFor(() => expect(frames).toHaveBeenCalled());
        await userEvent.click(canvas.getByRole('button', { name: 'Leave' }));
        await expect(canvasElement.querySelector('canvas')).toBeNull();
        frames.mockClear();
        await new Promise((resolve) => setTimeout(resolve, 200));
        await expect(frames).not.toHaveBeenCalled();
    },
};

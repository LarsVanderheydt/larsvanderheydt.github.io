const mixes = {
    sea: 'var(--surface)',
    land: 'color-mix(in srgb, var(--text) 17%, var(--surface))',
    country: 'color-mix(in srgb, var(--text) 28%, var(--surface))',
    grid: 'color-mix(in srgb, var(--text) 7%, transparent)',
    ahead: 'color-mix(in srgb, var(--text) 62%, var(--surface))',
    text: 'var(--text)',
    accent: 'var(--accent)',
};

export type Colours = Record<keyof typeof mixes, string>;

/** A canvas cannot read custom properties, so an element inside the stage works them out. */
export const readColours = (stage: HTMLElement): Colours => {
    const probe = document.createElement('i');
    stage.append(probe);
    const read = (mix: string): string => {
        probe.style.color = mix;
        return getComputedStyle(probe).color;
    };
    const colours: Colours = {
        sea: read(mixes.sea),
        land: read(mixes.land),
        country: read(mixes.country),
        grid: read(mixes.grid),
        ahead: read(mixes.ahead),
        text: read(mixes.text),
        accent: read(mixes.accent),
    };
    probe.remove();
    return colours;
};

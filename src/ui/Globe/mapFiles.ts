import type { DetailFile, WorldFile } from './decode';

// Every part of the map is a file of its own, fetched when it is first needed. An object, so a story can replace one.
export const mapFiles = {
    engine: () => import('./engine'),
    world: (): Promise<WorldFile> => import('./data/world.json').then((file) => file.default),
    norway: (): Promise<DetailFile> => import('./data/norway.json').then((file) => file.default),
    belgium: (): Promise<DetailFile> => import('./data/belgium.json').then((file) => file.default),
};

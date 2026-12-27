import { describe, expect, it } from 'vitest';

import { cvs, unfilledPrompts } from './cv';
import { favouriteGames, otherGames } from './games';
import { currentHome, places, trips } from './places';

const isOnEarth = ([longitude, latitude]: [number, number]): boolean =>
    Math.abs(longitude) <= 180 && Math.abs(latitude) <= 90;

const points = [...places, ...trips.flatMap((trip) => trip.stops)];

describe('places and trips', () => {
    it('holds every named place and trip once', () => {
        expect(places.map((p) => p.id).toSorted()).toEqual(Object.keys(cvs.en.about.countries).toSorted());
        expect(trips.map((t) => t.id).toSorted()).toEqual(Object.keys(cvs.en.about.trips).toSorted());
        expect(new Set(points.map((p) => p.id))).toEqual(new Set(Object.keys(cvs.en.about.names)));
    });

    it('has a note for exactly the places Lars has lived', () => {
        const lived = places.filter((p) => p.lived).map((p) => p.id);
        expect(lived.toSorted()).toEqual(Object.keys(cvs.en.about.livedNotes).toSorted());
        expect(lived).toContain(currentHome);
    });

    it('puts every point on the globe, longitude first', () => {
        expect(points.filter((p) => !isOnEarth(p.at))).toEqual([]);
        expect(places.filter((p) => p.region === 'norway' && p.at[1] < p.at[0])).toEqual([]);
    });

    it('holds no writing prompts, since the build only looks at the copy in cvs', () => {
        expect(unfilledPrompts([places, trips])).toEqual([]);
    });
});

describe('games', () => {
    it('explains every favourite and links each game to its own page on BoardGameGeek', () => {
        const games = [...favouriteGames, ...otherGames];
        expect(favouriteGames.map((g) => g.id).toSorted()).toEqual(Object.keys(cvs.en.about.games.why).toSorted());
        expect(new Set(games.map((g) => g.href)).size).toBe(8);
        expect(games.filter((g) => !/^https:\/\/boardgamegeek\.com\/boardgame\/\d+$/.test(g.href))).toEqual([]);
    });
});

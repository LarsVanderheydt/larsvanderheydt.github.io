type Game<Id extends string> = { id: Id; name: string; href: string };

export type FavouriteGameId = 'dune-uprising' | 'seti' | 'castles-of-burgundy' | 'harmonies' | 'got-five';

export type OtherGameId = 'marvel-champions' | 'spirit-island' | 'ares-expedition';

const page = (id: number): string => `https://boardgamegeek.com/boardgame/${id}`;

// In order: the first is the favourite.
export const favouriteGames: Game<FavouriteGameId>[] = [
    { id: 'dune-uprising', name: 'Dune: Imperium – Uprising', href: page(397598) },
    { id: 'seti', name: 'SETI', href: page(418059) },
    { id: 'castles-of-burgundy', name: 'The Castles of Burgundy: Special Edition', href: page(363622) },
    { id: 'harmonies', name: 'Harmonies', href: page(414317) },
    { id: 'got-five', name: 'Got Five!', href: page(453526) },
];

// The ones Lars would love to play more.
export const otherGames: Game<OtherGameId>[] = [
    { id: 'marvel-champions', name: 'Marvel Champions', href: page(285774) },
    { id: 'spirit-island', name: 'Spirit Island', href: page(162886) },
    { id: 'ares-expedition', name: 'Terraforming Mars: Ares Expedition', href: page(328871) },
];

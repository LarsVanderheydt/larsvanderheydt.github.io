import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';

import { favouriteGames, otherGames } from '../../content/games';
import { BoardGames } from './BoardGames';

const meta: Meta<typeof BoardGames> = { title: 'Sections/BoardGames', component: BoardGames };
export default meta;

export const Default: StoryObj<typeof BoardGames> = {
    play: async ({ canvas, canvasElement }) => {
        const favourites = [...canvasElement.querySelectorAll('ol h3 a')].map((a) => a.getAttribute('href'));
        await expect(favourites).toEqual(favouriteGames.map((game) => game.href));
        await expect(canvas.getByText(/^Relaxing and not too hard/)).toBeVisible();
        await expect(
            otherGames.map((game) =>
                canvas.getByRole('link', { name: `${game.name} (opens in a new tab)` }).getAttribute('href'),
            ),
        ).toEqual(otherGames.map((game) => game.href));
        await expect(canvas.queryByText('Top 5')).toBeNull();
        await expect(canvas.getByRole('link', { name: 'See which ones I own (opens in a new tab)' })).toBeVisible();
    },
};

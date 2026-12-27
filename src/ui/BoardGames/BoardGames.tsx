import { favouriteGames, otherGames } from '../../content/games';
import { useCv } from '../../i18n/CvContext';
import { DocSection } from '../DocSection/DocSection';
import { RichText } from '../RichText/RichText';
import { SiteLink } from '../SiteLink/SiteLink';
import './BoardGames.css';

export function BoardGames() {
    const { games } = useCv().about;

    return (
        <DocSection id="games" title={games.title}>
            <p className="section-intro">{games.intro}</p>
            <ol className="board-games__favourites">
                {favouriteGames.map((game) => (
                    <li key={game.id}>
                        <h3>
                            <SiteLink className="board-games__link" href={game.href}>
                                {game.name}
                            </SiteLink>
                        </h3>
                        <p>{games.why[game.id]}</p>
                    </li>
                ))}
            </ol>
            <p className="board-games__collection">
                <RichText text={games.collection} />
            </p>
            <h3 className="board-games__other-title">{games.otherTitle}</h3>
            <ul className="board-games__others">
                {otherGames.map((game) => (
                    <li key={game.id}>
                        <SiteLink className="board-games__link" href={game.href}>
                            {game.name}
                        </SiteLink>
                    </li>
                ))}
            </ul>
        </DocSection>
    );
}

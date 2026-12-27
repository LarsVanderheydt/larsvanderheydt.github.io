import { useCv } from '../../i18n/CvContext';
import type { Lang } from '../../i18n/lang';
import type { Theme } from '../../theme/theme';
import { BoardGames } from '../BoardGames/BoardGames';
import { PlacesSection } from '../PlacesSection/PlacesSection';
import './AboutPage.css';

type Props = { theme: Theme; lang: Lang };

export function AboutPage({ theme, lang }: Props) {
    const { about, labels } = useCv();

    return (
        <main id="main" className="page about-page">
            <h1 className="about-page__title">{labels.about}</h1>
            <p className="about-page__lead">{about.lead}</p>
            <PlacesSection theme={theme} lang={lang} />
            <div className="about-page__games">
                <BoardGames />
            </div>
        </main>
    );
}

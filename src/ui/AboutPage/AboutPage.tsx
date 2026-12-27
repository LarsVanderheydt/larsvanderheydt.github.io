import { useCv } from '../../i18n/CvContext';
import { RichText } from '../RichText/RichText';
import './AboutPage.css';

export function AboutPage() {
    const { about } = useCv();

    return (
        <main id="main" className="about-page page">
            <h1 className="about-page__title">{about.title}</h1>
            <ul className="about-page__rows">
                {Object.entries(about.rows).map(([id, row]) => (
                    <li key={id}>
                        <h2>{row.title}</h2>
                        <p>
                            <RichText text={row.body} />
                        </p>
                    </li>
                ))}
            </ul>
        </main>
    );
}

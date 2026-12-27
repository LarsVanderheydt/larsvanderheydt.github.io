import { useCv } from '../../i18n/CvContext';
import './AboutPage.css';

export function AboutPage() {
    const { about, labels } = useCv();

    return (
        <main id="main" className="page about-page">
            <h1 className="about-page__title">{labels.about}</h1>
            <p className="about-page__lead">{about.lead}</p>
        </main>
    );
}

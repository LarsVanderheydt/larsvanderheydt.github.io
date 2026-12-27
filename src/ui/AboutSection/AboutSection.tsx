import { useCv } from '../../i18n/CvContext';
import { DocSection } from '../DocSection/DocSection';
import { RichText } from '../RichText/RichText';

export function AboutSection() {
    const { about, labels } = useCv();

    return (
        <DocSection id="about" title={labels.about}>
            <ul className="row-list">
                {Object.entries(about).map(([id, row]) => (
                    <li key={id}>
                        <h3 className="row-list__title">{row.title}</h3>
                        <p>
                            <RichText text={row.body} />
                        </p>
                    </li>
                ))}
            </ul>
        </DocSection>
    );
}

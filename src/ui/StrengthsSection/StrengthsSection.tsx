import { useCv } from '../../i18n/CvContext';
import { Section } from '../Section/Section';
import './StrengthsSection.css';

export function StrengthsSection() {
    const cv = useCv();

    return (
        <Section id="strengths" title={cv.sections.strengths.title}>
            <ol className="strengths">
                {cv.strengths.map((s) => (
                    <li key={s.title}>
                        <h3>{s.title}</h3>
                        <p className="strengths__body">{s.body}</p>
                        <ul className="strengths__how">
                            {s.how.map((h) => (
                                <li key={h}>{h}</li>
                            ))}
                        </ul>
                        <p className="strengths__proof">{s.proof}</p>
                    </li>
                ))}
            </ol>
        </Section>
    );
}

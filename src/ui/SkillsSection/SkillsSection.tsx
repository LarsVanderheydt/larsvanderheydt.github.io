import { useCv } from '../../i18n/CvContext';
import { Section } from '../Section/Section';
import './SkillsSection.css';

export function SkillsSection() {
    const cv = useCv();

    return (
        <Section id="skills" title={cv.sections.skills.title}>
            <dl className="skills">
                {cv.skills.map((s) => (
                    <div key={s.group}>
                        <dt>{s.group}</dt>
                        <dd>{s.items.map((i) => i.name).join(' · ')}</dd>
                    </div>
                ))}
                <div>
                    <dt>{cv.labels.languages}</dt>
                    <dd>{cv.languages.join(' · ')}</dd>
                </div>
                <div>
                    <dt>{cv.labels.education}</dt>
                    {cv.education.map((e) => (
                        <dd key={e.degree}>{[e.degree, e.school, e.period].filter(Boolean).join(', ')}</dd>
                    ))}
                </div>
            </dl>
        </Section>
    );
}

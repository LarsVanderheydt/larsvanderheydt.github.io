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
                        <dd>
                            <ul className="skills__items">
                                {s.items.map((i) => (
                                    <li key={i.name}>
                                        <strong>{i.name}</strong>
                                        <span>{i.detail}</span>
                                    </li>
                                ))}
                            </ul>
                        </dd>
                    </div>
                ))}
                <div>
                    <dt>{cv.labels.education}</dt>
                    {cv.education.map((e) => (
                        <dd key={e.degree}>{e.school ? `${e.degree}, ${e.school}` : e.degree}</dd>
                    ))}
                </div>
                <div>
                    <dt>{cv.labels.languages}</dt>
                    <dd>{cv.languages.join(' · ')}</dd>
                </div>
            </dl>
        </Section>
    );
}

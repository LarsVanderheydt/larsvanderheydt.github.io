import { useCv } from '../../i18n/CvContext';
import { ProjectSummary } from '../ProjectSummary/ProjectSummary';
import { Section } from '../Section/Section';
import './ProjectsSection.css';

export function ProjectsSection() {
    const cv = useCv();

    return (
        <Section id="projects" title={cv.sections.projects.title}>
            <p className="projects__intro">{cv.projects.intro}</p>
            <ul className="projects">
                {cv.projects.items.map((p) => (
                    <li key={p.id} id={`project-${p.id}`}>
                        <ProjectSummary project={p} />
                    </li>
                ))}
            </ul>
        </Section>
    );
}

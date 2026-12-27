import { useCv } from '../../i18n/CvContext';
import { ProjectList } from '../ProjectList/ProjectList';
import { Section } from '../Section/Section';

export function ProjectsSection() {
    const cv = useCv();

    return (
        <Section id="projects" title={cv.sections.projects.title}>
            <ProjectList projects={cv.projects.items} />
        </Section>
    );
}

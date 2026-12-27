import { useCv } from '../../i18n/CvContext';
import { pagePaths } from '../../routing/page';
import type { ProjectId } from '../../routing/page';
import { ProjectEntry } from '../ProjectEntry/ProjectEntry';
import { SiteLink } from '../SiteLink/SiteLink';
import '../CompanyPage/CompanyPage.css';
import './ProjectPage.css';

type Props = { id: ProjectId };

// Built on the company page's intro, so both sub-pages open the same way.
export function ProjectPage({ id }: Props) {
    const cv = useCv();
    const project = cv.projects.items.find((p) => p.id === id);
    if (!project) return null;
    const others = cv.projects.items.filter((p) => p.id !== id);

    return (
        <main id="main" className="layout__main company">
            <section aria-labelledby="project-title" className="company__intro">
                <a className="company__back" href={`${pagePaths.home}#projects`}>
                    ← {cv.labels.backToProjects}
                </a>
                <h2 id="project-title" className="company__title">
                    {project.name}
                </h2>
                <p className="project-meta">
                    {project.kind} · {project.period}
                </p>
                <p className="company__lead">{project.what}</p>
                {project.links && (
                    <p className="project-links">
                        {project.links.map((link) => (
                            <SiteLink key={link.href} className="project-link" href={link.href}>
                                {link.label} <span aria-hidden="true">→</span>
                            </SiteLink>
                        ))}
                    </p>
                )}
            </section>
            {/* Keyed so Back/Forward between projects starts a fresh entry, with no dialog left open. */}
            <ProjectEntry key={project.id} project={project} />
            <nav className="project-page__more" aria-labelledby="project-more-title">
                <h2 id="project-more-title">{cv.labels.otherProjects}</h2>
                <ul>
                    {others.map((p) => (
                        <li key={p.id}>
                            <a href={pagePaths[`project:${p.id}`]}>
                                {p.name} <span>· {p.kind}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </main>
    );
}

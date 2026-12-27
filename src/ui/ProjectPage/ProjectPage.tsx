import { useCv } from '../../i18n/CvContext';
import { pagePaths } from '../../routing/page';
import type { ProjectId } from '../../routing/page';
import { ProjectEntry } from '../ProjectEntry/ProjectEntry';
import { SiteLink } from '../SiteLink/SiteLink';
import './ProjectPage.css';

type Props = { id: ProjectId };

export function ProjectPage({ id }: Props) {
    const cv = useCv();
    const project = cv.projects.items.find((p) => p.id === id);
    if (!project) return null;
    const others = cv.projects.items.filter((p) => p.id !== id);

    return (
        <main id="main" className="page project-page">
            <a className="project-page__back" href={`${pagePaths.home}#projects`}>
                ← {cv.labels.backToProjects}
            </a>
            <div className="project-page__head">
                <div>
                    <h1 className="project-page__title">{project.name}</h1>
                    <p className="project-meta">
                        {project.kind} · {project.period}
                    </p>
                </div>
                <div className="project-page__intro">
                    <p className="project-page__lead">{project.what}</p>
                    {project.links && (
                        <p className="project-links">
                            {project.links.map((link) => (
                                <SiteLink key={link.href} className="project-link" href={link.href}>
                                    {link.label} <span aria-hidden="true">→</span>
                                </SiteLink>
                            ))}
                        </p>
                    )}
                </div>
            </div>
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

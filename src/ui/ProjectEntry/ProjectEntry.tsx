import type { Project } from '../../content/cv';
import { useCv } from '../../i18n/CvContext';
import { Screenshot } from '../Screenshot/Screenshot';
import { StatList } from '../StatList/StatList';
import './ProjectEntry.css';

type Props = { project: Project };

// The full entry under a project page's intro, which already shows the name, kind and what it is.
export function ProjectEntry({ project }: Props) {
    const { labels } = useCv();

    return (
        <article className="project-entry" aria-label={project.name}>
            <Screenshot {...project.screenshot} />
            <div className="project-entry__cols">
                <div className="project-entry__col">
                    <h3>{labels.projectWhy}</h3>
                    <p className="project-entry__why">{project.why}</p>
                    <StatList stats={[project.fact]} />
                </div>
                <div className="project-entry__col">
                    <h3>{labels.projectHow}</h3>
                    <dl className="project-entry__points">
                        {project.how.map((point) => (
                            <div key={point.title}>
                                <dt>{point.title}</dt>
                                <dd>{point.body}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
            <div className="project-entry__foot">
                <ul className="tags" aria-label={labels.builtWith}>
                    {project.tags.map((t) => (
                        <li key={t}>{t}</li>
                    ))}
                </ul>
                {project.link ? (
                    <a className="project-link" href={project.link.href}>
                        {project.link.label} <span aria-hidden="true">→</span>
                    </a>
                ) : (
                    <p className="project-note">{project.note}</p>
                )}
            </div>
        </article>
    );
}

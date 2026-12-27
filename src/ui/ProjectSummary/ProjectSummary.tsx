import type { Project } from '../../content/cv';
import { useCv } from '../../i18n/CvContext';
import { pagePaths } from '../../routing/page';
import { Screenshot } from '../Screenshot/Screenshot';
import { SiteLink } from '../SiteLink/SiteLink';
import './ProjectSummary.css';

type Props = { project: Project };

// The short block on the CV; the full entry lives on the project's own page.
export function ProjectSummary({ project }: Props) {
    const { labels } = useCv();
    const headingId = `project-${project.id}-name`;
    const [shot] = project.screenshots ?? [];

    return (
        <article
            className={shot ? 'project-summary' : 'project-summary project-summary--no-shot'}
            aria-labelledby={headingId}
        >
            <div className="project-summary__text">
                <header className="project-summary__head">
                    <h3 id={headingId} className="project-summary__name">
                        {project.name}
                    </h3>
                    <p className="project-meta">
                        {project.kind} · {project.period}
                    </p>
                </header>
                <p className="project-summary__what">{project.what}</p>
                {project.fact && (
                    <p className="project-summary__fact">
                        <strong>{project.fact.value}</strong> {project.fact.label}
                    </p>
                )}
                <p className="project-links">
                    <a className="project-link" href={pagePaths[`project:${project.id}`]}>
                        {labels.readMore} {project.name} <span aria-hidden="true">→</span>
                    </a>
                    {project.links?.map((link) => (
                        <SiteLink key={link.href} className="project-link" href={link.href}>
                            {link.label} <span aria-hidden="true">→</span>
                        </SiteLink>
                    ))}
                    {project.note && <span className="project-note">{project.note}</span>}
                </p>
            </div>
            {shot && <Screenshot {...shot} caption={undefined} size="small" />}
        </article>
    );
}

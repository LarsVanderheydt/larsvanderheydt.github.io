import { useState } from 'react';

import type { Project, ScreenshotContent } from '../../content/cv';
import { useCv } from '../../i18n/CvContext';
import { FlowDiagram } from '../FlowDiagram/FlowDiagram';
import { Screenshot } from '../Screenshot/Screenshot';
import { ScreenshotDialog } from '../ScreenshotDialog/ScreenshotDialog';
import { StatList } from '../StatList/StatList';
import './ProjectEntry.css';

type Props = { project: Project };

// The full entry under a project page's intro, which already shows the name, kind, what it is and any public link.
export function ProjectEntry({ project }: Props) {
    const { labels } = useCv();
    const shots = project.screenshots ?? [];
    const [first, ...rest] = shots;
    const viewable = shots.filter((shot) => shot.src);
    const [open, setOpen] = useState<number | null>(null);
    const enlarge = (shot: ScreenshotContent) => ({
        label: labels.enlarge,
        onOpen: () => setOpen(viewable.indexOf(shot)),
    });

    return (
        <article className="project-entry" aria-label={project.name}>
            {project.flow && <FlowDiagram {...project.flow} />}
            {first && (
                <div className="project-entry__shots">
                    <Screenshot {...first} enlarge={enlarge(first)} />
                    {rest.length > 0 && (
                        <div className="project-entry__more-shots">
                            {rest.map((shot) => (
                                <Screenshot key={shot.src ?? shot.placeholder} {...shot} enlarge={enlarge(shot)} />
                            ))}
                        </div>
                    )}
                </div>
            )}
            <ScreenshotDialog shots={viewable} index={open} onIndexChange={setOpen} onClose={() => setOpen(null)} />
            <div className="project-entry__cols">
                <div className="project-entry__col">
                    <h3>{labels.projectWhy}</h3>
                    <p className="project-entry__why">{project.why}</p>
                    {project.fact && <StatList stats={[project.fact]} />}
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
                {project.note && <p className="project-note">{project.note}</p>}
            </div>
        </article>
    );
}

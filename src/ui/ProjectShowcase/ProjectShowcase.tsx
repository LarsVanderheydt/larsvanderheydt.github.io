import { useState } from 'react';

import type { Project, ScreenshotContent } from '../../content/cv';
import { useCv } from '../../i18n/CvContext';
import { pagePaths } from '../../routing/page';
import { FlowDiagram } from '../FlowDiagram/FlowDiagram';
import { Screenshot } from '../Screenshot/Screenshot';
import { ScreenshotDialog } from '../ScreenshotDialog/ScreenshotDialog';
import { SiteLink } from '../SiteLink/SiteLink';
import './ProjectShowcase.css';

type Props = { projects: Project[] };

/** The home page's projects: why each exists beside its first screenshot, or above its flow when it has one. */
export function ProjectShowcase({ projects }: Props) {
    const { labels } = useCv();
    const [open, setOpen] = useState<ScreenshotContent | null>(null);

    return (
        <>
            <ul className="project-showcase">
                {projects.map((project) => {
                    const [shot] = project.screenshots ?? [];
                    const [link] = project.links ?? [];

                    return (
                        <li
                            key={project.id}
                            className={project.flow ? 'project-show project-show--flow' : 'project-show'}
                        >
                            <div className="project-show__text">
                                <div>
                                    <h3 className="project-show__name">{project.name}</h3>
                                    <p className="project-meta">
                                        {project.kind} · {project.period}
                                    </p>
                                    <p className="project-show__lead">{project.home.lead}</p>
                                </div>
                                <div className="project-show__more">
                                    {project.home.body.map((text) => (
                                        <p key={text}>{text}</p>
                                    ))}
                                    <p className="project-show__links">
                                        <a className="project-link" href={pagePaths[`project:${project.id}`]}>
                                            {project.home.link}
                                        </a>
                                        {link && (
                                            <SiteLink className="project-link" href={link.href}>
                                                {link.label}
                                            </SiteLink>
                                        )}
                                    </p>
                                    {project.note && <p className="project-note">{project.note}</p>}
                                </div>
                            </div>
                            {project.flow ? (
                                <FlowDiagram {...project.flow} />
                            ) : (
                                shot && (
                                    <Screenshot
                                        {...shot}
                                        enlarge={{ label: labels.enlarge, onOpen: () => setOpen(shot) }}
                                    />
                                )
                            )}
                        </li>
                    );
                })}
            </ul>
            {/* One shot at a time: the next one would belong to another project. */}
            <ScreenshotDialog
                shots={open ? [open] : []}
                index={open ? 0 : null}
                onIndexChange={() => {}}
                onClose={() => setOpen(null)}
            />
        </>
    );
}

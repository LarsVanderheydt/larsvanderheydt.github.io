import type { Project } from '../../content/cv';
import { pagePaths } from '../../routing/page';

type Props = { projects: Pick<Project, 'id' | 'name' | 'line'>[] };

export function ProjectList({ projects }: Props) {
    return (
        <ul className="row-list">
            {projects.map((project) => (
                <li key={project.id}>
                    <a className="row-list__title" href={pagePaths[`project:${project.id}`]}>
                        {project.name}
                    </a>
                    <p>{project.line}</p>
                </li>
            ))}
        </ul>
    );
}

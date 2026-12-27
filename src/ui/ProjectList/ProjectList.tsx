import type { Project } from '../../content/cv';
import { pagePaths } from '../../routing/page';
import './ProjectList.css';

type Props = { projects: Pick<Project, 'id' | 'name' | 'line'>[] };

export function ProjectList({ projects }: Props) {
    return (
        <ul className="project-list">
            {projects.map((project) => (
                <li key={project.id}>
                    <a href={pagePaths[`project:${project.id}`]}>{project.name}</a>
                    <p>{project.line}</p>
                </li>
            ))}
        </ul>
    );
}

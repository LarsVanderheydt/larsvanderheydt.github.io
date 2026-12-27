import { pagePaths } from '../routing/page';
import type { Cv, Project, Role, Work } from './cv';
import { cvPdfs } from './cvPdfs';

const lines = (items: string[]): string => items.map((item) => `- ${item}`).join('\n');

const blocks = (...parts: string[]): string => parts.filter((part) => part !== '').join('\n\n');

const linkOf = (label: string, href: string): string => `[${label}](${href})`;

const urlOf = (cv: Cv, path: string): string => new URL(path, cv.pdf.siteUrl).href;

const contactLines = (cv: Cv): string =>
    lines([`Email: ${cv.email}`, ...cv.links.map((link) => linkOf(link.label, link.href))]);

const projectUrl = (cv: Cv, project: Project): string => urlOf(cv, pagePaths[`project:${project.id}`]);

/** A short summary of the site with links, in the llms.txt format. */
export const llmsTxt = (cv: Cv): string =>
    `${blocks(
        `# ${cv.name}`,
        `> ${cv.home.meta.description}`,
        `${cv.labels.languages}: ${cv.languages.join(', ')}.`,
        `## ${cv.labels.cv}`,
        lines([
            linkOf('CV, web', urlOf(cv, pagePaths.cv)),
            linkOf('CV, plain text', urlOf(cv, '/cv.md')),
            linkOf('CV, PDF, English', urlOf(cv, cvPdfs.en)),
            linkOf('CV, PDF, Dutch', urlOf(cv, cvPdfs.nl)),
        ]),
        `## ${cv.sections.projects.title}`,
        lines(cv.projects.items.map((p) => `${linkOf(p.name, projectUrl(cv, p))}: ${p.what}`)),
        `## ${cv.labels.contact}`,
        contactLines(cv),
    )}\n`;

const roleBlock = (role: Role): string =>
    blocks(
        `### ${role.title}, ${role.company}`,
        `${role.period} · ${role.location}`,
        role.summary,
        lines(role.details),
    );

const workBlock = (work: Work): string =>
    blocks(`### ${work.title}`, `${work.period} · ${work.tags.join(', ')}`, work.summary, lines(work.details));

const projectBlock = (cv: Cv, project: Project): string =>
    blocks(
        `### ${project.name}`,
        `${project.kind} · ${project.period} · ${project.tags.join(', ')}`,
        project.what,
        project.fact ? `${project.fact.value} ${project.fact.label}.` : '',
        lines([
            linkOf(`${cv.labels.readMore} ${project.name}`, projectUrl(cv, project)),
            ...(project.links ?? []).map((link) => linkOf(link.label, link.href)),
        ]),
        project.note ?? '',
    );

/** The whole CV page as Markdown. */
export const cvMarkdown = (cv: Cv): string =>
    `${blocks(
        `# ${cv.name}`,
        cv.role,
        `${cv.status.employer}, ${cv.status.move}. ${cv.location}.`,
        cv.pitch,
        cv.intro,
        `## ${cv.labels.contact}`,
        contactLines(cv),
        `## ${cv.sections.experience.title}`,
        ...cv.roles.map(roleBlock),
        `## ${cv.sections.work.title}`,
        ...cv.work.map(workBlock),
        `## ${cv.sections.projects.title}`,
        cv.projects.intro,
        ...cv.projects.items.map((project) => projectBlock(cv, project)),
        `## ${cv.sections.strengths.title}`,
        ...cv.strengths.map((s) => blocks(`### ${s.title}`, s.body, lines(s.how), s.proof)),
        `## ${cv.sections.skills.title}`,
        ...cv.skills.map((s) => blocks(`### ${s.group}`, lines(s.items.map((i) => `${i.name}: ${i.detail}`)))),
        `## ${cv.labels.education}`,
        lines(cv.education.map((e) => [e.degree, e.school, e.period].filter(Boolean).join(', '))),
        `## ${cv.labels.languages}`,
        lines(cv.languages),
        `## ${cv.sections.ai.title}`,
        cv.ai.intro,
        lines(cv.ai.practices.map((p) => `${p.title}: ${p.body}`)),
        `## ${cv.sections.personal.title}`,
        lines(cv.personal.map((p) => `${p.label}: ${p.href ? linkOf(p.value, p.href) : p.value}`)),
    )}\n`;

/** The generated files by file name, always in English. */
export const plainTextFiles = (cv: Cv): Record<string, string> => ({
    'llms.txt': llmsTxt(cv),
    'cv.md': cvMarkdown(cv),
});

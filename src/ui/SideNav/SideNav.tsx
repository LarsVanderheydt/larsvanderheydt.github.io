import { useCv } from '../../i18n/CvContext';
import type { SectionId } from '../../content/cv';
import { pagePaths } from '../../routing/page';
import type { Page } from '../../routing/page';
import './SideNav.css';

const splitOnce = (text: string, word: string): [string, string] => {
    const i = text.indexOf(word);
    return [text.slice(0, i), text.slice(i + word.length)];
};

// On a sub-page the section links point back into the CV, so the sidebar reads the same on every page.
type Props = { page?: Page };

export function SideNav({ page = 'cv' }: Props) {
    const cv = useCv();
    const onSubPage = page !== 'cv';
    const currentSection: SectionId | null = page.startsWith('project:') ? 'projects' : null;
    const [before, after] = splitOnce(cv.intro, cv.company.linkText);

    return (
        <aside className="side-nav" aria-label={cv.labels.introduction}>
            <p className="side-nav__intro">
                {before}
                <a
                    className="side-nav__company"
                    href={pagePaths.company}
                    aria-current={page === 'company' ? 'page' : undefined}
                >
                    {cv.company.linkText}
                </a>
                {after}
            </p>
            <nav aria-label={cv.labels.sections} data-print="hide">
                <ul className="side-nav__links">
                    {Object.entries(cv.sections).map(([id, s]) => (
                        <li key={id}>
                            <a
                                href={`${onSubPage ? pagePaths.cv : ''}#${id}`}
                                aria-current={id === currentSection ? 'true' : undefined}
                            >
                                {s.nav}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}

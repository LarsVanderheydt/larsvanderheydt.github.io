import { useCv } from '../../i18n/CvContext';
import { pagePaths } from '../../routing/page';
import type { Page } from '../../routing/page';
import './SideNav.css';

// On the company page the section links point back into the CV, so the list reads the same on both.
type Props = { page?: Extract<Page, 'cv' | 'company'> };

export function SideNav({ page = 'cv' }: Props) {
    const cv = useCv();

    return (
        <nav className="side-nav" aria-label={cv.labels.sections} data-print="hide">
            <ul className="side-nav__links">
                {Object.entries(cv.sections).map(([id, s]) => (
                    <li key={id}>
                        <a href={`${page === 'cv' ? '' : pagePaths.cv}#${id}`}>{s.nav}</a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

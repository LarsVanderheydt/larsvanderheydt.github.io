import { useCv } from '../../i18n/CvContext';
import './SideNav.css';

const splitOnce = (text: string, word: string): [string, string] => {
    const i = text.indexOf(word);
    return [text.slice(0, i), text.slice(i + word.length)];
};

// On the company page the section links point back into the CV, so the sidebar reads the same on both pages.
type Props = { onCompanyPage?: boolean };

export function SideNav({ onCompanyPage = false }: Props) {
    const cv = useCv();
    const [before, after] = splitOnce(cv.intro, cv.company.linkText);

    return (
        <aside className="side-nav" aria-label={cv.labels.introduction}>
            <p className="side-nav__intro">
                {before}
                <a className="side-nav__company" href="/tripletex/" aria-current={onCompanyPage ? 'page' : undefined}>
                    {cv.company.linkText}
                </a>
                {after}
            </p>
            <nav aria-label={cv.labels.sections} data-print="hide">
                <ul className="side-nav__links">
                    {Object.entries(cv.sections).map(([id, s]) => (
                        <li key={id}>
                            <a href={`${onCompanyPage ? '/' : ''}#${id}`}>{s.nav}</a>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}

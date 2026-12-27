import { useCv } from '../../i18n/CvContext';
import type { Lang } from '../../i18n/lang';
import { pagePaths } from '../../routing/page';
import type { Page } from '../../routing/page';
import type { Theme } from '../../theme/theme';
import { LanguageToggle } from '../LanguageToggle/LanguageToggle';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import './SiteHeader.css';

type Props = { page: Page; theme: Theme; lang: Lang; onToggleTheme: () => void; onToggleLang: () => void };

export function SiteHeader({ page, theme, lang, onToggleTheme, onToggleLang }: Props) {
    const { name, labels, sections } = useCv();
    const home = page === 'home' ? '' : pagePaths.home;
    const currentOn = (target: Page): 'page' | undefined => (page === target ? 'page' : undefined);

    return (
        <header className="site-header" data-print="hide">
            <div className="site-header__inner page">
                <a className="site-header__name" href={pagePaths.home} aria-current={currentOn('home')}>
                    {name}
                </a>
                <nav className="site-header__nav" aria-label={labels.mainNav}>
                    <a className="site-header__section" href={`${home}#projects`}>
                        {sections.projects.nav}
                    </a>
                    <a href={pagePaths.about} aria-current={currentOn('about')}>
                        {labels.about}
                    </a>
                    <a className="site-header__section" href={`${home}#contact`}>
                        {labels.contact}
                    </a>
                    <a className="site-header__cv" href={pagePaths.cv} aria-current={currentOn('cv')}>
                        {labels.cv}
                    </a>
                </nav>
                <div className="site-header__toggles">
                    <LanguageToggle lang={lang} onToggle={onToggleLang} />
                    <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                </div>
            </div>
        </header>
    );
}

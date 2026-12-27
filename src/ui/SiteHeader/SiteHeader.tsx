import { useCv } from '../../i18n/CvContext';
import type { Lang } from '../../i18n/lang';
import { pagePaths } from '../../routing/page';
import type { Page } from '../../routing/page';
import type { Theme } from '../../theme/theme';
import { LanguageToggle } from '../LanguageToggle/LanguageToggle';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import './SiteHeader.css';

const navPages = ['home', 'about', 'cv'] as const;

type Props = { page: Page; theme: Theme; lang: Lang; onToggleTheme: () => void; onToggleLang: () => void };

export function SiteHeader({ page, theme, lang, onToggleTheme, onToggleLang }: Props) {
    const { name, labels } = useCv();

    return (
        <header className="site-header" data-print="hide">
            <div className="site-header__inner page">
                <a className="site-header__name" href={pagePaths.home}>
                    {name}
                </a>
                <nav className="site-header__nav" aria-label={labels.mainNav}>
                    {navPages.map((target) => (
                        <a key={target} href={pagePaths[target]} aria-current={page === target ? 'page' : undefined}>
                            {labels[target]}
                        </a>
                    ))}
                </nav>
                <div className="site-header__toggles">
                    <LanguageToggle lang={lang} onToggle={onToggleLang} />
                    <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                </div>
            </div>
        </header>
    );
}

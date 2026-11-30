import { useEffect } from 'react';

import { cvs } from './content/cv';
import { CvContext } from './i18n/CvContext';
import { useLang } from './i18n/useLang';
import { usePage } from './routing/usePage';
import { useTheme } from './theme/useTheme';
import { AiSection } from './ui/AiSection/AiSection';
import { CompanyPage } from './ui/CompanyPage/CompanyPage';
import { ExperienceSection } from './ui/ExperienceSection/ExperienceSection';
import { Footer } from './ui/Footer/Footer';
import { Hero } from './ui/Hero/Hero';
import { PersonalSection } from './ui/PersonalSection/PersonalSection';
import { LanguageToggle } from './ui/LanguageToggle/LanguageToggle';
import { SideNav } from './ui/SideNav/SideNav';
import { SkillsSection } from './ui/SkillsSection/SkillsSection';
import { StrengthsSection } from './ui/StrengthsSection/StrengthsSection';
import { ThemeToggle } from './ui/ThemeToggle/ThemeToggle';
import { WorkSection } from './ui/WorkSection/WorkSection';
import './App.css';

// Rendered by pdf/render.js from pdf/cv.en.html; English only, so the Dutch label says so.
const cvPdf = '/lars-vanderheydt-cv.pdf';

export function App() {
    const { theme, toggle: toggleTheme } = useTheme();
    const { lang, toggle: toggleLang } = useLang();
    const page = usePage();
    const cv = cvs[lang];

    useEffect(() => {
        document.title = page === 'company' ? `${cv.company.title} · ${cv.name}` : `${cv.name}, ${cv.role}`;
    }, [page, cv]);

    // Content renders after load, so the browser's own jump to a #hash from another page finds nothing.
    useEffect(() => {
        if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    }, []);

    return (
        <CvContext value={cv}>
            <a className="skip-link" href="#main">
                {cv.labels.skipLink}
            </a>
            <Hero
                theme={theme}
                actions={
                    <>
                        <a className="pill-button" href={cvPdf} download data-print="hide">
                            {cv.labels.downloadCv}
                        </a>
                        <LanguageToggle lang={lang} onToggle={toggleLang} />
                        <ThemeToggle theme={theme} onToggle={toggleTheme} />
                    </>
                }
            />
            <div className="layout page">
                <SideNav onCompanyPage={page === 'company'} />
                {page === 'company' ? (
                    <CompanyPage />
                ) : (
                    <main id="main" className="layout__main">
                        <StrengthsSection />
                        <WorkSection />
                        <ExperienceSection />
                        <AiSection />
                        <SkillsSection />
                        <PersonalSection />
                    </main>
                )}
            </div>
            <Footer />
        </CvContext>
    );
}

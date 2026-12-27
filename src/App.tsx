import { useEffect } from 'react';

import { cvs } from './content/cv';
import { cvPdfs } from './content/cvPdfs';
import { pageMeta } from './content/pageMeta';
import { CvContext } from './i18n/CvContext';
import { otherLang } from './i18n/lang';
import { useLang } from './i18n/useLang';
import { projectOf } from './routing/page';
import { usePage } from './routing/usePage';
import { useTheme } from './theme/useTheme';
import { AboutPage } from './ui/AboutPage/AboutPage';
import { AiSection } from './ui/AiSection/AiSection';
import { CompanyPage } from './ui/CompanyPage/CompanyPage';
import { ExperienceSection } from './ui/ExperienceSection/ExperienceSection';
import { Footer } from './ui/Footer/Footer';
import { Hero } from './ui/Hero/Hero';
import { HomePage } from './ui/HomePage/HomePage';
import { PersonalSection } from './ui/PersonalSection/PersonalSection';
import { ProjectPage } from './ui/ProjectPage/ProjectPage';
import { ProjectsSection } from './ui/ProjectsSection/ProjectsSection';
import { SideNav } from './ui/SideNav/SideNav';
import { SiteHeader } from './ui/SiteHeader/SiteHeader';
import { SkillsSection } from './ui/SkillsSection/SkillsSection';
import { StrengthsSection } from './ui/StrengthsSection/StrengthsSection';
import { WorkSection } from './ui/WorkSection/WorkSection';
import './App.css';

export function App() {
    const { theme, toggle: toggleTheme } = useTheme();
    const { lang, toggle: toggleLang } = useLang();
    const page = usePage();
    const cv = cvs[lang];
    const projectId = projectOf(page);
    const isWebsitePage = page === 'home' || page === 'about';

    useEffect(() => {
        const { title, description } = pageMeta(cv, page);
        document.title = title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', description);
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
            <SiteHeader page={page} theme={theme} lang={lang} onToggleTheme={toggleTheme} onToggleLang={toggleLang} />
            {isWebsitePage ? (
                page === 'home' ? (
                    <HomePage />
                ) : (
                    <AboutPage />
                )
            ) : (
                <>
                    <Hero
                        theme={theme}
                        cvPdf={cvPdfs[lang]}
                        otherCvPdf={{ href: cvPdfs[otherLang(lang)], lang: otherLang(lang) }}
                    />
                    <div className="layout page">
                        <SideNav page={page} />
                        {projectId ? (
                            <ProjectPage id={projectId} />
                        ) : page === 'company' ? (
                            <CompanyPage />
                        ) : (
                            <main id="main" className="layout__main">
                                <ExperienceSection />
                                <WorkSection />
                                <ProjectsSection />
                                <StrengthsSection />
                                <SkillsSection />
                                <AiSection />
                                <PersonalSection />
                            </main>
                        )}
                    </div>
                </>
            )}
            <Footer hasLinks={!isWebsitePage} />
        </CvContext>
    );
}

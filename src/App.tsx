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
import { CompanyPage } from './ui/CompanyPage/CompanyPage';
import { ContactSection } from './ui/ContactSection/ContactSection';
import { ExperienceSection } from './ui/ExperienceSection/ExperienceSection';
import { Footer } from './ui/Footer/Footer';
import { Hero } from './ui/Hero/Hero';
import { HomePage } from './ui/HomePage/HomePage';
import { PrSidebar } from './ui/PrSidebar/PrSidebar';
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
    const { label, reviewers, checks } = cv.review;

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
            {page === 'home' ? (
                <HomePage />
            ) : page === 'about' ? (
                <AboutPage />
            ) : projectId ? (
                <ProjectPage id={projectId} />
            ) : (
                <>
                    <Hero
                        theme={theme}
                        cvPdf={cvPdfs[lang]}
                        otherCvPdf={{ href: cvPdfs[otherLang(lang)], lang: otherLang(lang) }}
                        page={page === 'company' ? 'company' : 'cv'}
                    />
                    {page === 'company' ? (
                        <div className="layout page">
                            <SideNav page="company" />
                            <CompanyPage />
                        </div>
                    ) : (
                        <>
                            <div className="layout page">
                                <SideNav />
                                <main id="main" className="layout__main">
                                    <ExperienceSection />
                                    <WorkSection />
                                    <ProjectsSection />
                                    <StrengthsSection />
                                    <SkillsSection />
                                </main>
                                <PrSidebar label={label} reviewers={reviewers} checks={checks} />
                            </div>
                            <div className="contact-end page">
                                <ContactSection />
                            </div>
                        </>
                    )}
                </>
            )}
            <Footer hasLinks={page !== 'home' && page !== 'cv'} />
        </CvContext>
    );
}

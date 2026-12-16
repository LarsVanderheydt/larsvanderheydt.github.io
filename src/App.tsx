import { useEffect } from 'react';

import { cvs } from './content/cv';
import { CvContext } from './i18n/CvContext';
import type { Lang } from './i18n/lang';
import { otherLang } from './i18n/lang';
import { useLang } from './i18n/useLang';
import { projectOf } from './routing/page';
import { usePage } from './routing/usePage';
import { useTheme } from './theme/useTheme';
import { AiSection } from './ui/AiSection/AiSection';
import { CompanyPage } from './ui/CompanyPage/CompanyPage';
import { ExperienceSection } from './ui/ExperienceSection/ExperienceSection';
import { Footer } from './ui/Footer/Footer';
import { Hero } from './ui/Hero/Hero';
import { PersonalSection } from './ui/PersonalSection/PersonalSection';
import { ProjectPage } from './ui/ProjectPage/ProjectPage';
import { ProjectsSection } from './ui/ProjectsSection/ProjectsSection';
import { LanguageToggle } from './ui/LanguageToggle/LanguageToggle';
import { SideNav } from './ui/SideNav/SideNav';
import { SkillsSection } from './ui/SkillsSection/SkillsSection';
import { StrengthsSection } from './ui/StrengthsSection/StrengthsSection';
import { ThemeToggle } from './ui/ThemeToggle/ThemeToggle';
import { WorkSection } from './ui/WorkSection/WorkSection';
import './App.css';

// Rendered by pdf/render.js, one per language; English keeps the unsuffixed path so links already shared still work.
const cvPdfs: Record<Lang, string> = { en: '/lars-vanderheydt-cv.pdf', nl: '/lars-vanderheydt-cv-nl.pdf' };

export function App() {
    const { theme, toggle: toggleTheme } = useTheme();
    const { lang, toggle: toggleLang } = useLang();
    const page = usePage();
    const cv = cvs[lang];
    const projectId = projectOf(page);

    useEffect(() => {
        const project = cv.projects.items.find((p) => p.id === projectId);
        document.title = project
            ? `${project.name} · ${cv.name}`
            : page === 'company'
              ? `${cv.company.title} · ${cv.name}`
              : `${cv.name}, ${cv.role}`;
    }, [page, projectId, cv]);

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
                cvPdf={cvPdfs[lang]}
                otherCvPdf={{ href: cvPdfs[otherLang(lang)], lang: otherLang(lang) }}
                actions={
                    <>
                        <LanguageToggle lang={lang} onToggle={toggleLang} />
                        <ThemeToggle theme={theme} onToggle={toggleTheme} />
                    </>
                }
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
            <Footer />
        </CvContext>
    );
}

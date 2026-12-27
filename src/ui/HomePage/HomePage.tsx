import { useCv } from '../../i18n/CvContext';
import { pagePaths } from '../../routing/page';
import { AboutSection } from '../AboutSection/AboutSection';
import { CopyField } from '../CopyField/CopyField';
import { DocSection } from '../DocSection/DocSection';
import { DocsLayout } from '../DocsLayout/DocsLayout';
import { DoDont } from '../DoDont/DoDont';
import { EraDialog } from '../EraDialog/EraDialog';
import { HomeHero } from '../HomeHero/HomeHero';
import { PrSidebar } from '../PrSidebar/PrSidebar';
import { ProjectList } from '../ProjectList/ProjectList';
import { RichText } from '../RichText/RichText';
import { SiteLink } from '../SiteLink/SiteLink';
import './HomePage.css';

export function HomePage() {
    const cv = useCv();
    const { home } = cv;

    return (
        <main id="main">
            <HomeHero
                eyebrow={home.eyebrow}
                headline={home.headline}
                intro={<RichText text={home.intro} />}
                aside={
                    <EraDialog
                        eras={home.eras}
                        title={cv.name}
                        question={home.dialog.question}
                        primary={{ href: pagePaths.cv, label: home.dialog.cv }}
                        secondary={{ href: '#projects', label: home.dialog.projects }}
                        legend={home.dialog.legend}
                        closeLabel={home.dialog.close}
                    />
                }
            />
            <DocsLayout aside={<PrSidebar label={home.sidebar} reviewers={home.reviewers} checks={home.checks} />}>
                {/* The PDFs link to this id. */}
                <DocSection id="projects" title={cv.sections.projects.title}>
                    <ProjectList projects={cv.projects.items} />
                </DocSection>
                <DocSection id="do-dont" title={home.doDont.title} lead={<RichText text={home.doDont.lead} />}>
                    <DoDont
                        doTitle={home.doDont.doTitle}
                        dos={home.doDont.dos}
                        dontTitle={home.doDont.dontTitle}
                        donts={home.doDont.donts}
                    />
                </DocSection>
                <AboutSection />
                <DocSection id="contact" title={cv.labels.contact}>
                    <CopyField value={cv.email} href={`mailto:${cv.email}`} labels={home.contact} />
                    <p className="home-page__links">
                        {cv.links.toReversed().map((link) => (
                            <SiteLink key={link.href} href={link.href}>
                                {link.label}
                            </SiteLink>
                        ))}
                    </p>
                </DocSection>
                <DocSection id="agents" title={home.agents.title}>
                    <p className="home-page__agents">{home.agents.body}</p>
                    <ul className="home-page__files">
                        <li>
                            <a href="/llms.txt">/llms.txt</a>
                            <span>{home.agents.summaryFile}</span>
                        </li>
                        <li>
                            <a href="/cv.md">/cv.md</a>
                            <span>{home.agents.cvFile}</span>
                        </li>
                    </ul>
                </DocSection>
            </DocsLayout>
        </main>
    );
}

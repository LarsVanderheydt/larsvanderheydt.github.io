import { useCv } from '../../i18n/CvContext';
import { pagePaths } from '../../routing/page';
import { ContactSection } from '../ContactSection/ContactSection';
import { DocSection } from '../DocSection/DocSection';
import { DoDont } from '../DoDont/DoDont';
import { EraDialog } from '../EraDialog/EraDialog';
import { HomeHero } from '../HomeHero/HomeHero';
import { ProjectShowcase } from '../ProjectShowcase/ProjectShowcase';
import { RichText } from '../RichText/RichText';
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
            <div className="home-page__projects page">
                {/* The PDFs link to this id. */}
                <DocSection id="projects" title={cv.sections.projects.title}>
                    <ProjectShowcase projects={cv.projects.items} />
                </DocSection>
            </div>
            <div className="home-page__end page">
                <DocSection id="do-dont" title={home.doDont.title} lead={<RichText text={home.doDont.lead} />}>
                    <DoDont
                        doTitle={home.doDont.doTitle}
                        dos={home.doDont.dos}
                        dontTitle={home.doDont.dontTitle}
                        donts={home.doDont.donts}
                    />
                </DocSection>
                <ContactSection />
                <DocSection id="agents" title={home.agents.title}>
                    <p>{home.agents.body}</p>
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
            </div>
        </main>
    );
}

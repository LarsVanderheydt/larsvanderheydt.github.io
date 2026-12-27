import { Suspense, lazy } from 'react';

import { useCv } from '../../i18n/CvContext';
import type { Lang } from '../../i18n/lang';
import { pagePaths } from '../../routing/page';
import type { Page } from '../../routing/page';
import type { Theme } from '../../theme/theme';
import { HeroFacts } from '../HeroFacts/HeroFacts';
import { SiteLink } from '../SiteLink/SiteLink';
import './Hero.css';

const HeroAurora = lazy(() => import('../../shaders/HeroAurora/HeroAurora'));

type Props = {
    theme: Theme;
    // The CV in the language on screen, and the one in the other language.
    cvPdf: string;
    otherCvPdf: { href: string; lang: Lang };
    page?: Extract<Page, 'cv' | 'company'>;
};

const splitOnce = (text: string, word: string): [string, string] => {
    const i = text.indexOf(word);
    return [text.slice(0, i), text.slice(i + word.length)];
};

export function Hero({ theme, cvPdf, otherCvPdf, page = 'cv' }: Props) {
    const cv = useCv();
    const [before, after] = splitOnce(cv.intro, cv.company.linkText);

    return (
        <section className="hero" aria-labelledby="hero-name">
            <div className="hero__backdrop" aria-hidden="true" data-print="hide">
                <Suspense>
                    <HeroAurora theme={theme} />
                </Suspense>
            </div>
            <div className="hero__inner page">
                {page === 'cv' && (
                    <p className="hero__state" data-print="hide">
                        <span aria-hidden="true">●</span> {cv.review.state}
                    </p>
                )}
                <p className="hero__role">{cv.role}</p>
                <h1 id="hero-name" className="hero__name">
                    {cv.name}
                </h1>
                <p className="hero__status">
                    <strong>{cv.status.employer}</strong> · {cv.status.move}
                </p>
                <p className="hero__pitch">{cv.pitch}</p>
                <p className="hero__intro">
                    {before}
                    <a
                        className="hero__company"
                        href={pagePaths.company}
                        aria-current={page === 'company' ? 'page' : undefined}
                    >
                        {cv.company.linkText}
                    </a>
                    {after}
                </p>
                <HeroFacts
                    facts={[
                        { term: cv.labels.languages, value: cv.languages.join(' · ') },
                        {
                            term: cv.labels.contact,
                            value: (
                                <>
                                    <a href={`mailto:${cv.email}`}>{cv.email}</a>
                                    <br />
                                    {cv.links.map((l) => (
                                        <span key={l.label}>
                                            <SiteLink href={l.href}>{l.label}</SiteLink> ·{' '}
                                        </span>
                                    ))}
                                    {cv.location}
                                </>
                            ),
                        },
                    ]}
                />
                <div className="hero__cta" data-print="hide">
                    <a className="hero__download" href={cvPdf} download>
                        {cv.labels.downloadCv}
                    </a>
                    <a href={otherCvPdf.href} hrefLang={otherCvPdf.lang} lang={otherCvPdf.lang} download>
                        {cv.labels.otherLanguageCv}
                    </a>
                </div>
            </div>
        </section>
    );
}

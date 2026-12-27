import { Suspense, lazy } from 'react';

import { useCv } from '../../i18n/CvContext';
import type { Lang } from '../../i18n/lang';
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
};

export function Hero({ theme, cvPdf, otherCvPdf }: Props) {
    const cv = useCv();

    return (
        <section className="hero" aria-labelledby="hero-name">
            <div className="hero__backdrop" aria-hidden="true" data-print="hide">
                <Suspense>
                    <HeroAurora theme={theme} />
                </Suspense>
            </div>
            <div className="hero__inner page">
                <p className="hero__role">{cv.role}</p>
                <h1 id="hero-name" className="hero__name">
                    {cv.name}
                </h1>
                <p className="hero__status">
                    <strong>{cv.status.employer}</strong> · {cv.status.move}
                </p>
                <p className="hero__pitch">{cv.pitch}</p>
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

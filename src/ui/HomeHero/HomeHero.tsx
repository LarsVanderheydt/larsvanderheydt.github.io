import type { ReactNode } from 'react';

import './HomeHero.css';

type Props = { eyebrow: string; headline: string; intro: ReactNode; aside: ReactNode };

export function HomeHero({ eyebrow, headline, intro, aside }: Props) {
    return (
        <div className="home-hero page">
            <section aria-labelledby="home-title">
                <p className="home-hero__eyebrow">{eyebrow}</p>
                <h1 id="home-title" className="home-hero__title">
                    {headline}
                </h1>
                <p className="home-hero__intro">{intro}</p>
            </section>
            {aside}
        </div>
    );
}

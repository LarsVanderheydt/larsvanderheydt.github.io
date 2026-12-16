import type { ReactNode } from 'react';

import './HeroFacts.css';

export type HeroFact = { term: string; value: ReactNode };

type Props = { facts: HeroFact[] };

export function HeroFacts({ facts }: Props) {
    return (
        <dl className="hero-facts">
            {facts.map((f) => (
                <div key={f.term}>
                    <dt>{f.term}</dt>
                    <dd>{f.value}</dd>
                </div>
            ))}
        </dl>
    );
}

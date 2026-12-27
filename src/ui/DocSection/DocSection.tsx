import type { ReactNode } from 'react';

import './DocSection.css';

type Props = { id: string; title: string; lead?: ReactNode; children: ReactNode };

export function DocSection({ id, title, lead, children }: Props) {
    const headingId = `${id}-title`;

    return (
        <section id={id} aria-labelledby={headingId} className="doc-section">
            <h2 id={headingId} className="doc-section__title">
                {title}
            </h2>
            {lead && <p className="doc-section__lead">{lead}</p>}
            {children}
        </section>
    );
}

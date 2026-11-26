import type { Stat } from '../../content/cv';
import { useCv } from '../../i18n/CvContext';
import './CompanyPage.css';

function Stats({ stats }: { stats: Stat[] }) {
    return (
        <dl className="company__stats">
            {stats.map((s) => (
                <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                </div>
            ))}
        </dl>
    );
}

export function CompanyPage() {
    const { company } = useCv();

    return (
        <main id="main" className="layout__main company">
            <section aria-labelledby="company-title" className="company__intro">
                <a className="company__back" href="/">
                    ← {company.back}
                </a>
                <h2 id="company-title" className="company__title">
                    {company.title}
                </h2>
                <p className="company__lead">{company.lead}</p>
                <Stats stats={company.stats} />
            </section>
            {company.sections.map((s) => (
                <section key={s.title} className="company__section">
                    <h2>{s.title}</h2>
                    <p>{s.body}</p>
                    {s.stats.length > 0 && <Stats stats={s.stats} />}
                </section>
            ))}
            <section className="company__section company__sources">
                <h2>{company.sourcesTitle}</h2>
                <p>{company.sourcesNote}</p>
                <ul>
                    {company.sources.map((s) => (
                        <li key={s.href}>
                            <a href={s.href}>{s.label}</a>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
}

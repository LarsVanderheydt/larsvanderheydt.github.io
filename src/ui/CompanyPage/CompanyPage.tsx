import { useCv } from '../../i18n/CvContext';
import { pagePaths } from '../../routing/page';
import { SiteLink } from '../SiteLink/SiteLink';
import { StatList } from '../StatList/StatList';
import './CompanyPage.css';

export function CompanyPage() {
    const { company } = useCv();

    return (
        <main id="main" className="layout__main company">
            <section aria-labelledby="company-title" className="company__intro">
                <a className="company__back" href={pagePaths.cv}>
                    ← {company.back}
                </a>
                <h2 id="company-title" className="company__title">
                    {company.title}
                </h2>
                <p className="company__lead">{company.lead}</p>
                <StatList stats={company.stats} />
            </section>
            {company.sections.map((s) => (
                <section key={s.title} className="company__section">
                    <h2>{s.title}</h2>
                    <p>{s.body}</p>
                    {s.stats.length > 0 && <StatList stats={s.stats} />}
                </section>
            ))}
            <section className="company__section company__sources">
                <h2>{company.sourcesTitle}</h2>
                <p>{company.sourcesNote}</p>
                <ul>
                    {company.sources.map((s) => (
                        <li key={s.href}>
                            <SiteLink href={s.href}>{s.label}</SiteLink>
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
}

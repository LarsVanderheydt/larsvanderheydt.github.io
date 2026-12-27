import { GithubIcon, PassedIcon, PullRequestIcon, UsersIcon } from '@storybook/icons';

import type { Review } from '../../content/cv';
import { SiteLink } from '../SiteLink/SiteLink';
import './PrSidebar.css';

type Props = Omit<Review, 'state'>;

export function PrSidebar({ label, reviewers, checks }: Props) {
    const { author, team } = reviewers;

    return (
        <aside className="pr-sidebar" aria-label={label} data-print="hide">
            <section aria-labelledby="reviewers-title">
                <h2 id="reviewers-title" className="pr-sidebar__title">
                    {reviewers.title} <PullRequestIcon size={14} aria-hidden="true" />
                </h2>
                <ul className="pr-sidebar__reviewers">
                    <li>
                        <span className="pr-sidebar__avatar" aria-hidden="true">
                            LV
                        </span>
                        <p className="pr-sidebar__who">
                            <strong>{author.name}</strong> <span>{author.role}</span>
                        </p>
                        <SiteLink className="pr-sidebar__github" href={author.href} aria-label={author.linkLabel}>
                            <GithubIcon size={18} aria-hidden="true" />
                        </SiteLink>
                    </li>
                    <li>
                        <span className="pr-sidebar__avatar pr-sidebar__avatar--team" aria-hidden="true">
                            <UsersIcon size={16} />
                        </span>
                        <p className="pr-sidebar__who">
                            <strong>{team.name}</strong> <span>{team.role}</span>
                        </p>
                        <span className="pr-sidebar__state">{team.state}</span>
                    </li>
                </ul>
            </section>
            <section aria-labelledby="checks-title">
                <h2 id="checks-title" className="pr-sidebar__title">
                    {checks.title}
                </h2>
                <details className="pr-sidebar__details">
                    <summary className="pr-sidebar__passed">
                        <PassedIcon size={16} aria-hidden="true" />
                        <span>{checks.passed}</span>
                    </summary>
                    <ul className="pr-sidebar__checks">
                        {Object.entries(checks.reasons).map(([name, reason]) => (
                            <li key={name}>
                                <PassedIcon size={14} aria-hidden="true" />
                                <p>
                                    <strong>{name}</strong> <span>{reason}</span>
                                </p>
                            </li>
                        ))}
                    </ul>
                    <p className="pr-sidebar__runs">
                        <SiteLink href={checks.runs.href}>{checks.runs.text}</SiteLink>
                    </p>
                </details>
            </section>
        </aside>
    );
}

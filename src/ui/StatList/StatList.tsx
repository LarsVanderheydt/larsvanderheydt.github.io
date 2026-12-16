import type { Stat } from '../../content/cv';
import './StatList.css';

type Props = { stats: Stat[] };

// The label comes first in the markup so a screen reader hears what a number means before the number itself.
export function StatList({ stats }: Props) {
    return (
        <dl className="stat-list">
            {stats.map((s) => (
                <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                </div>
            ))}
        </dl>
    );
}

import type { ComponentProps } from 'react';

import { useCv } from '../../i18n/CvContext';
import { isOtherSite } from '../../routing/siteLink';
import './SiteLink.css';

type Props = ComponentProps<'a'> & { href: string };

/** A link whose address decides the tab: another site opens in a new one and says so to screen readers. */
export function SiteLink({ children, 'aria-label': label, ...link }: Props) {
    const { labels } = useCv();
    if (!isOtherSite(link.href)) {
        return (
            <a {...link} aria-label={label}>
                {children}
            </a>
        );
    }
    const note = ` (${labels.newTab})`;

    // An aria-label replaces the text inside the link, so there the note belongs in the label.
    return (
        <a {...link} aria-label={label && label + note} target="_blank" rel="noopener">
            {children}
            {!label && <span className="site-link__note">{note}</span>}
        </a>
    );
}

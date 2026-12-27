import { useCv } from '../../i18n/CvContext';
import { SiteLink } from '../SiteLink/SiteLink';
import './Footer.css';

// The home page already has a contact section, so it leaves the links out.
type Props = { hasLinks?: boolean };

export function Footer({ hasLinks = true }: Props) {
    const cv = useCv();

    return (
        <footer className="footer page">
            <p>
                {cv.name} · {cv.location}
            </p>
            {hasLinks && (
                <ul className="footer__links">
                    <li>
                        <a href={`mailto:${cv.email}`}>{cv.email}</a>
                    </li>
                    {cv.links.map((l) => (
                        <li key={l.label}>
                            <SiteLink href={l.href}>{l.label}</SiteLink>
                        </li>
                    ))}
                </ul>
            )}
        </footer>
    );
}

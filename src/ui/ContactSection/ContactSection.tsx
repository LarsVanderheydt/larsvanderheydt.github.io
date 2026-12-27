import { useCv } from '../../i18n/CvContext';
import { CopyField } from '../CopyField/CopyField';
import { DocSection } from '../DocSection/DocSection';
import { SiteLink } from '../SiteLink/SiteLink';
import './ContactSection.css';

export function ContactSection() {
    const { labels, email, links, home } = useCv();

    return (
        <DocSection id="contact" title={labels.contact}>
            <CopyField value={email} href={`mailto:${email}`} labels={home.contact} />
            <p className="contact-section__links">
                {links.toReversed().map((link) => (
                    <SiteLink key={link.href} href={link.href}>
                        {link.label}
                    </SiteLink>
                ))}
            </p>
        </DocSection>
    );
}

import type { MouseEvent } from 'react';

import type { ScreenshotContent } from '../../content/cv';
import './Screenshot.css';

// enlarge links the image to its file, named "<label>: <alt>"; a plain left click calls onOpen instead of
// following it, so a new tab or no JS still gets the file. Left out, the image is not a link.
type Props = ScreenshotContent & { size?: 'large' | 'small'; enlarge?: { label: string; onOpen: () => void } };

const isPlainClick = (event: MouseEvent): boolean =>
    event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

// Screenshots are 16:10; the width and height attributes reserve that box before the image loads.
export function Screenshot({ src, alt, placeholder, caption, size = 'large', enlarge }: Props) {
    const image = src ? (
        <img
            className="screenshot__frame screenshot__image"
            src={src}
            alt={alt}
            width={1600}
            height={1000}
            loading="lazy"
        />
    ) : null;

    const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
        if (!enlarge || !isPlainClick(event)) return;
        event.preventDefault();
        // Safari does not focus a clicked link, and the dialog hands focus back to what had it.
        event.currentTarget.focus();
        enlarge.onOpen();
    };

    return (
        <figure className={`screenshot screenshot--${size}`}>
            {image === null ? (
                <div className="screenshot__frame">
                    <p className="screenshot__label">{placeholder}</p>
                </div>
            ) : enlarge ? (
                <a className="screenshot__link" href={src} aria-label={`${enlarge.label}: ${alt}`} onClick={onClick}>
                    {image}
                </a>
            ) : (
                image
            )}
            {caption && <figcaption>{caption}</figcaption>}
        </figure>
    );
}

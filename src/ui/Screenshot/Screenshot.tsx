import type { ScreenshotContent } from '../../content/cv';
import './Screenshot.css';

// fullSizeLabel links the image to its file, named "<label>: <alt>"; left out, the image is not a link.
type Props = ScreenshotContent & { size?: 'large' | 'small'; fullSizeLabel?: string };

// Screenshots are 16:10; the width and height attributes reserve that box before the image loads.
export function Screenshot({ src, alt, placeholder, caption, size = 'large', fullSizeLabel }: Props) {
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

    return (
        <figure className={`screenshot screenshot--${size}`}>
            {image === null ? (
                <div className="screenshot__frame">
                    <p className="screenshot__label">{placeholder}</p>
                </div>
            ) : fullSizeLabel ? (
                <a className="screenshot__link" href={src} aria-label={`${fullSizeLabel}: ${alt}`}>
                    {image}
                </a>
            ) : (
                image
            )}
            {caption && <figcaption>{caption}</figcaption>}
        </figure>
    );
}

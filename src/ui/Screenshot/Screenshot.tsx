import type { ScreenshotContent } from '../../content/cv';
import './Screenshot.css';

type Props = ScreenshotContent & { size?: 'large' | 'small' };

// Screenshots are 16:10; the width and height attributes reserve that box before the image loads.
export function Screenshot({ src, alt, placeholder, caption, size = 'large' }: Props) {
    return (
        <figure className={`screenshot screenshot--${size}`}>
            {src ? (
                <img
                    className="screenshot__frame screenshot__image"
                    src={src}
                    alt={alt}
                    width={1600}
                    height={1000}
                    loading="lazy"
                />
            ) : (
                <div className="screenshot__frame">
                    <p className="screenshot__label">{placeholder}</p>
                </div>
            )}
            {caption && <figcaption>{caption}</figcaption>}
        </figure>
    );
}

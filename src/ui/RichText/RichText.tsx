import type { RichText as Content } from '../../content/cv';
import './RichText.css';

type Props = { text: Content };

export function RichText({ text }: Props) {
    return text.map((part) =>
        typeof part === 'string' ? (
            part
        ) : (
            <a key={part.href} className="rich-text__link" href={part.href}>
                {part.text}
            </a>
        ),
    );
}

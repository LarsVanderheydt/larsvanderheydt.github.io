import type { RichText as Content } from '../../content/cv';
import { RichText } from '../RichText/RichText';
import './DoDont.css';

type Props = { doTitle: string; dos: Content[]; dontTitle: string; donts: Content[] };

export function DoDont({ doTitle, dos, dontTitle, donts }: Props) {
    return (
        <div className="do-dont">
            <div className="do-dont__do">
                <h3>{doTitle}</h3>
                <ul>
                    {dos.map((text) => (
                        <li key={JSON.stringify(text)}>
                            <span className="do-dont__mark" aria-hidden="true">
                                ✓
                            </span>
                            <p>
                                <RichText text={text} />
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <h3>{dontTitle}</h3>
                <ul>
                    {donts.map((text) => (
                        <li key={JSON.stringify(text)}>
                            <span className="do-dont__mark" aria-hidden="true">
                                ✕
                            </span>
                            <p>
                                <RichText text={text} />
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

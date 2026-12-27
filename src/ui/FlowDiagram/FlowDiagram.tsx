import { useId } from 'react';
import type { CSSProperties } from 'react';

import type { Flow } from '../../content/cv';
import './FlowDiagram.css';

// The title is one level under the heading the flow stands below.
type Props = Flow & { titleLevel?: 2 | 3 };

type CssVars = Record<`--${string}`, number>;

// Custom properties are not part of CSSProperties, so this is the one place they are let through.
const cssVars = (vars: CssVars): CSSProperties => vars;

// The owner is named in words on every step; the dot and the fill only repeat it. Dots and the loop line are decorative.
export function FlowDiagram({ title, steps, loop, caption, titleLevel = 3 }: Props) {
    const Title = `h${titleLevel}` as const;
    const titleId = useId();

    return (
        <figure className="flow" style={cssVars({ '--steps': steps.length })}>
            <Title className="flow__title" id={titleId}>
                {title}
            </Title>
            <ol className="flow__steps" aria-labelledby={titleId}>
                {steps.map((step) => (
                    <li key={step.name} className={`flow__step flow__step--${step.owner}`}>
                        <span className="flow__owner">{step.ownerLabel}</span>
                        <span className="flow__mark" aria-hidden="true" />
                        <span className="flow__name">{step.name}</span>
                        <span className="flow__body">{step.body}</span>
                    </li>
                ))}
            </ol>
            {loop && (
                <div
                    className="flow__loop"
                    style={cssVars({ '--steps': steps.length, '--from': loop.from, '--to': loop.to })}
                >
                    <span className="flow__loop-line" aria-hidden="true" />
                    <p className="flow__loop-text">{loop.text}</p>
                </div>
            )}
            <figcaption className="flow__caption">{caption}</figcaption>
        </figure>
    );
}

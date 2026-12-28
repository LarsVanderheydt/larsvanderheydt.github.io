import { useId, useRef, useState } from 'react';

import type { Era, EraId } from '../../content/cv';
import './EraDialog.css';

type Action = { href: string; label: string };

type Props = {
    eras: Record<EraId, Era>;
    title: string;
    question: string;
    primary: Action;
    secondary: Action;
    legend: string;
    closeLabel: string;
};

// The radios stay uncontrolled: the CSS reads `:checked`, so the looks switch without this script.
export function EraDialog({ eras, title, question, primary, secondary, legend, closeLabel }: Props) {
    const id = useId();
    const tokens = useRef<HTMLInputElement>(null);
    const [announced, setAnnounced] = useState<EraId | null>(null);
    const looks = Object.entries(eras) as [EraId, Era][];

    const close = (): void => {
        tokens.current?.click();
        tokens.current?.focus();
    };

    return (
        <div className="era">
            <div className="era__stage">
                {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- not modal, and not a set of form fields */}
                <div className="era__dialog" role="group" aria-labelledby={`${id}-title`}>
                    <div className="era__bar">
                        <span aria-hidden="true">{title}</span>
                        <button type="button" className="era__close" aria-label={closeLabel} onClick={close}>
                            ×
                        </button>
                    </div>
                    <div className="era__body">
                        <p id={`${id}-title`} className="era__title">
                            {title}
                        </p>
                        <p className="era__question">{question}</p>
                        <div className="era__actions">
                            <a className="era__button" href={secondary.href}>
                                {secondary.label}
                            </a>
                            <a className="era__button era__button--primary" href={primary.href}>
                                {primary.label}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <fieldset className="era__picker">
                <legend>{legend}</legend>
                <div className="era__looks">
                    {looks.map(([look, { label }]) => (
                        <label key={look} data-label={label}>
                            <input
                                ref={look === 'tokens' ? tokens : undefined}
                                type="radio"
                                name={id}
                                value={look}
                                defaultChecked={look === 'tokens'}
                                onChange={() => setAnnounced(look)}
                            />
                            {label}
                        </label>
                    ))}
                </div>
            </fieldset>
            <div className="era__captions">
                {looks.map(([look, { caption }]) => (
                    <p key={look} data-era={look}>
                        {caption}
                    </p>
                ))}
            </div>
            <p className="era__live" aria-live="polite">
                {announced && eras[announced].caption}
            </p>
        </div>
    );
}

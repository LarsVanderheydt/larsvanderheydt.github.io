import { CopyIcon } from '@storybook/icons';
import { useEffect, useRef, useState } from 'react';

import './CopyField.css';

const resetAfterMs = 2000;

type Status = 'copy' | 'copied' | 'copyFailed';

type Props = { value: string; href: string; labels: Record<Status, string> };

export function CopyField({ value, href, labels }: Props) {
    const [status, setStatus] = useState<Status>('copy');
    const timer = useRef<number>(undefined);

    useEffect(() => () => clearTimeout(timer.current), []);

    const show = (next: Status): void => {
        clearTimeout(timer.current);
        setStatus(next);
        timer.current = window.setTimeout(() => setStatus('copy'), resetAfterMs);
    };

    const copy = async (): Promise<void> => {
        try {
            await navigator.clipboard.writeText(value);
            show('copied');
        } catch {
            show('copyFailed');
        }
    };

    return (
        <div className="copy-field">
            <a href={href}>{value}</a>
            <button type="button" className="copy-field__button" onClick={copy}>
                <CopyIcon size={13} aria-hidden="true" />
                <span aria-live="polite">{labels[status]}</span>
            </button>
        </div>
    );
}

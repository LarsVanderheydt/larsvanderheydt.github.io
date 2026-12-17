import { useEffect, useId, useRef } from 'react';

import type { ScreenshotContent } from '../../content/cv';
import { useCv } from '../../i18n/CvContext';
import './ScreenshotDialog.css';

type Props = {
    shots: ScreenshotContent[];
    // The shot on show; null keeps the dialog closed.
    index: number | null;
    onIndexChange: (index: number) => void;
    onClose: () => void;
};

const arrowSteps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1 };

// Steps through the shots and wraps around at either end.
const stepped = (index: number, by: number, count: number): number => (index + by + count) % count;

// One modal per page for every screenshot on it. showModal() gives the focus trap, the inert page and
// focus back on the trigger when it closes. onClose listens to the native close event, so it runs once
// whichever way the dialog closes.
export function ScreenshotDialog({ shots, index, onIndexChange, onClose }: Props) {
    const { labels } = useCv();
    const ref = useRef<HTMLDialogElement>(null);
    const captionId = useId();
    const shot = index === null ? undefined : shots[index];

    useEffect(() => {
        const dialog = ref.current;
        if (dialog === null) return;
        if (shot && !dialog.open) dialog.showModal();
        if (!shot && dialog.open) dialog.close();
    }, [shot]);

    // Native listeners: jsx-a11y does not count a dialog as interactive, so it refuses JSX handlers on one.
    useEffect(() => {
        const dialog = ref.current;
        if (dialog === null || index === null) return;
        const onKeyDown = (event: KeyboardEvent) => {
            const by = arrowSteps[event.key];
            if (by !== undefined && shots.length > 1) onIndexChange(stepped(index, by, shots.length));
            // Handled here too, so Esc closes through dialog.close() like every other path.
            if (event.key === 'Escape') {
                event.preventDefault();
                dialog.close();
            }
        };
        // The dialog fills the viewport, so a click on it and not on its content is a backdrop click. A second
        // click of a double click lands here right after the first opened the dialog, so it is ignored.
        const onClick = (event: MouseEvent) => {
            if (event.target === dialog && event.detail <= 1) dialog.close();
        };
        dialog.addEventListener('keydown', onKeyDown);
        dialog.addEventListener('click', onClick);
        return () => {
            dialog.removeEventListener('keydown', onKeyDown);
            dialog.removeEventListener('click', onClick);
        };
    }, [index, shots.length, onIndexChange]);

    const close = () => ref.current?.close();
    const step = (by: number) => {
        if (index !== null) onIndexChange(stepped(index, by, shots.length));
    };

    return (
        <dialog
            ref={ref}
            className="screenshot-dialog"
            aria-labelledby={shot?.caption ? captionId : undefined}
            aria-label={shot?.caption ? undefined : shot?.alt}
            onClose={onClose}
        >
            <button type="button" className="pill-button screenshot-dialog__close" onClick={close}>
                {labels.close}
            </button>
            {shot?.src && (
                <figure className="screenshot-dialog__figure">
                    <img
                        className="screenshot-dialog__image"
                        src={shot.src}
                        alt={shot.alt}
                        width={1600}
                        height={1000}
                    />
                    <div className="screenshot-dialog__foot">
                        {shot.caption && <figcaption id={captionId}>{shot.caption}</figcaption>}
                        {shots.length > 1 && (
                            <div className="screenshot-dialog__steps">
                                <button type="button" className="pill-button" onClick={() => step(-1)}>
                                    <span aria-hidden="true">←</span> {labels.previousScreenshot}
                                </button>
                                <button type="button" className="pill-button" onClick={() => step(1)}>
                                    {labels.nextScreenshot} <span aria-hidden="true">→</span>
                                </button>
                            </div>
                        )}
                    </div>
                </figure>
            )}
        </dialog>
    );
}

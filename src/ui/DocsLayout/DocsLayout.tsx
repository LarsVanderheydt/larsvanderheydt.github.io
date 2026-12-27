import type { ReactNode } from 'react';

import './DocsLayout.css';

type Props = { children: ReactNode; aside: ReactNode };

export function DocsLayout({ children, aside }: Props) {
    return (
        <div className="docs-layout page">
            <div>{children}</div>
            <div className="docs-layout__aside">{aside}</div>
        </div>
    );
}

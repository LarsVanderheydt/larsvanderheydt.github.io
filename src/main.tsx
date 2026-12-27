import '@fontsource-variable/inter';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from './App';
import { forwardLegacyHash } from './routing/legacyHash';
import './styles/tokens.css';
import './styles/base.css';

// Before the first render, so an old link to a CV section never shows the home page.
forwardLegacyHash();

const root = document.getElementById('root');
if (root) {
    createRoot(root).render(
        <StrictMode>
            <App />
        </StrictMode>,
    );
}

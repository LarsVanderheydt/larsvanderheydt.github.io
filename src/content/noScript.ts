import type { Cv } from './cv';
import { cvPdfs } from './cvPdfs';

const root = '<div id="root"></div>';

/**
 * The HTML of a page with what a visitor without JavaScript needs. In English, the language of every HTML entry. The
 * pages of Storybook and Vitest have no such root and stay as they are.
 */
export const withNoScript = (html: string, cv: Cv): string =>
    html.replace(
        root,
        `${root}
        <noscript>
            <main class="page no-script">
                <h1>${cv.name}</h1>
                <p>${cv.role}</p>
                <p>This site needs JavaScript. My CV does not:</p>
                <ul>
                    <li><a href="${cvPdfs.en}">${cv.labels.downloadCv}</a></li>
                    <li><a href="${cvPdfs.nl}" lang="nl" hreflang="nl">${cv.labels.otherLanguageCv}</a></li>
                    <li><a href="/cv.md">CV as plain text</a></li>
                </ul>
                <p>Email: <a href="mailto:${cv.email}">${cv.email}</a></p>
            </main>
        </noscript>`,
    );

// Renders pdf/template.ts with the CV data in src/content to one PDF per language in public/. Run by hand after
// changing the content: `pnpm pdf`. The PDFs are committed, not built in CI.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

import { chromium } from 'playwright';
import { runnerImport } from 'vite';

// Through Vite because the content modules are TypeScript with extensionless imports, which Node cannot load.
const { module: content } = await runnerImport('/src/content/cv.ts', { configFile: false });
const { module: template } = await runnerImport('/pdf/template.ts', { configFile: false });

// Writing prompts left in the copy would print on a CV a recruiter reads, so render nothing until they are filled in.
const unfilled = Object.entries(content.cvs).flatMap(([lang, cv]) =>
    content.unfilledPrompts(cv).map((prompt) => `  ${lang}: ${prompt}`),
);
if (unfilled.length > 0) {
    console.error(
        `Refusing to render: ${unfilled.length} writing prompts are still in src/content:\n${unfilled.join('\n')}`,
    );
    process.exit(1);
}

// Static weights, not the site's variable font: Chromium embeds variable fonts as Type 3, which copy-paste and ATS
// parsers split into single letters.
const fontUrl = async (weight) => {
    const file = new URL(`../node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff2`, import.meta.url);
    return `data:font/woff2;base64,${(await readFile(file)).toString('base64')}`;
};
const fonts = Object.fromEntries(await Promise.all([400, 500, 600, 700].map(async (w) => [w, await fontUrl(w)])));

// English keeps the unsuffixed path so links already shared still work.
const targets = { en: '../public/lars-vanderheydt-cv.pdf', nl: '../public/lars-vanderheydt-cv-nl.pdf' };

const browser = await chromium.launch();
try {
    for (const [lang, path] of Object.entries(targets)) {
        const target = fileURLToPath(new URL(path, import.meta.url));
        const page = await browser.newPage();
        await page.setContent(template.renderCvHtml(content.cvs[lang], lang, fonts), { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);
        await page.pdf({ path: target, preferCSSPageSize: true, printBackground: true, tagged: true, outline: false });
        await page.close();
        console.log(`Wrote ${target}`);
    }
} finally {
    await browser.close();
}

/// <reference types="vitest/config" />
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import react from '@vitejs/plugin-react';
import { defineConfig, runnerImport } from 'vite';
import type { Plugin } from 'vite';

import type * as Content from './src/content/cv.ts';
import type * as NoScript from './src/content/noScript.ts';
import type * as PlainText from './src/content/plainText.ts';
import { projectIds } from './src/routing/page.ts';

// The site deploys from main, so a build with writing prompts left in the copy fails instead of publishing them.
const refuseUnfilledPrompts = (): Plugin => ({
    name: 'refuse-unfilled-prompts',
    apply: 'build',
    async buildStart() {
        // Through the module runner: the content modules use extensionless imports the config loader cannot follow.
        const { module: content } = await runnerImport<typeof Content>('/src/content/cv.ts', {
            configFile: false,
        });
        const unfilled = content.unfilledPromptsMessage(content.cvs);
        if (unfilled) this.error(unfilled);
    },
});

const loadPlainTextFiles = async (): Promise<Record<string, string>> => {
    const { module: content } = await runnerImport<typeof Content>('/src/content/cv.ts', { configFile: false });
    const { module: plainText } = await runnerImport<typeof PlainText>('/src/content/plainText.ts', {
        configFile: false,
    });
    return plainText.plainTextFiles(content.cvs.en);
};

// Writes /llms.txt and /cv.md from the site's own copy, so they cannot say something else than the pages.
const plainTextFiles = (): Plugin => ({
    name: 'plain-text-files',
    async generateBundle() {
        for (const [fileName, source] of Object.entries(await loadPlainTextFiles())) {
            this.emitFile({ type: 'asset', fileName, source });
        }
    },
    async configureServer(server) {
        for (const fileName of Object.keys(await loadPlainTextFiles())) {
            // Built again on every request, so an edit to the copy shows without a restart.
            server.middlewares.use(`/${fileName}`, async (_, response) => {
                response.setHeader('Content-Type', 'text/plain; charset=utf-8');
                response.end((await loadPlainTextFiles())[fileName]);
            });
        }
    },
});

// Every page is empty without JavaScript, so each entry says where the CV is, from the site's own copy.
const noScript = (): Plugin => ({
    name: 'no-script',
    async transformIndexHtml(html) {
        const { module: content } = await runnerImport<typeof Content>('/src/content/cv.ts', { configFile: false });
        const { module } = await runnerImport<typeof NoScript>('/src/content/noScript.ts', { configFile: false });
        return module.withNoScript(html, content.cvs.en);
    },
});

export default defineConfig({
    plugins: [react(), refuseUnfilledPrompts(), plainTextFiles(), noScript()],
    build: {
        // The lazy shader chunk is large by nature and loads after first paint.
        chunkSizeWarningLimit: 3000,
        rollupOptions: {
            input: {
                main: 'index.html',
                about: 'about/index.html',
                cv: 'cv/index.html',
                tripletex: 'tripletex/index.html',
                ...Object.fromEntries(projectIds.map((id) => [`project-${id}`, `projects/${id}/index.html`])),
            },
        },
    },
    test: {
        projects: [
            {
                extends: true,
                test: { name: 'unit', include: ['src/**/*.test.ts', 'pdf/**/*.test.ts'], environment: 'node' },
            },
            {
                extends: true,
                plugins: [storybookTest({ configDir: '.storybook' })],
                test: {
                    name: 'storybook',
                    browser: {
                        enabled: true,
                        headless: true,
                        provider: playwright(),
                        instances: [{ browser: 'chromium' }],
                    },
                },
            },
        ],
    },
});

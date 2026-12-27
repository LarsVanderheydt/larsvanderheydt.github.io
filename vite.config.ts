/// <reference types="vitest/config" />
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import react from '@vitejs/plugin-react';
import { defineConfig, runnerImport } from 'vite';
import type { Plugin } from 'vite';

import type * as Content from './src/content/cv.ts';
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

export default defineConfig({
    plugins: [react(), refuseUnfilledPrompts()],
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

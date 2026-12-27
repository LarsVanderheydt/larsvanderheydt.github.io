import { describe, expect, it } from 'vitest';

import workflow from '../../.github/workflows/deploy.yml?raw';
import { checkNames } from './checks';
import { cvs } from './cv';

// Named steps that prepare a check instead of being one.
const setupSteps = ['Install Playwright Chromium'];

const jobSteps = (yaml: string, job: string): string[] => {
    const [, body = ''] = yaml.split(new RegExp(`^ {4}${job}:$`, 'm'));
    const [own] = body.split(/^ {4}\S/m);
    return [...own.matchAll(/^\s+- name: (.+)$/gm)].map(([, name]) => name.trim());
};

describe('checkNames', () => {
    it('names the steps of the ci job in deploy.yml, in order', () => {
        const steps = jobSteps(workflow, 'ci');
        expect(steps).toEqual(expect.arrayContaining(setupSteps));
        expect(steps.filter((step) => !setupSteps.includes(step))).toEqual([...checkNames]);
    });

    it.each(Object.entries(cvs))('gives the reasons in that order (%s)', (_, cv) => {
        expect(Object.keys(cv.review.checks.reasons)).toEqual([...checkNames]);
    });
});

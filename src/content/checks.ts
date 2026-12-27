// The named steps of the `ci` job in .github/workflows/deploy.yml, in order; checks.test.ts fails when they differ.
export const checkNames = ['TypeScript', 'Lint', 'Format', 'Unit tests', 'Storybook tests', 'Build'] as const;

export type CheckName = (typeof checkNames)[number];

import type { Cv } from './cv';

export const en: Cv = {
    languageName: 'English',
    labels: {
        skipLink: 'Skip to content',
        introduction: 'Introduction',
        sections: 'Sections',
        focusAreas: 'Focus areas',
        topics: 'Topics',
        education: 'Education',
        languages: 'Languages',
        darkMode: 'Dark mode',
        lightMode: 'Light mode',
        downloadCv: 'Download CV (PDF)',
    },
    sections: {
        strengths: { nav: 'Strengths', title: 'What I am good at' },
        work: { nav: 'Work', title: 'Selected work' },
        experience: { nav: 'Experience', title: 'Experience' },
        ai: { nav: 'AI', title: 'How I work with AI' },
        skills: { nav: 'Skills', title: 'Skills' },
        personal: { nav: 'Personal', title: 'Personal' },
    },
    name: 'Lars Vanderheydt',
    role: 'Platform Engineer',
    location: 'Oslo, Norway',
    pitch: 'I make large frontend codebases safer and easier to work in, so product teams ship faster with fewer surprises.',
    intro: 'Eight years building for the web, the last four at Tripletex. Most of them I spent on the bank team building product features, first as a developer and from 2023 as its tech lead. I’m now a Platform Engineer and look after the frontend setup every team builds on: shared config, pipelines and tests.',
    company: {
        linkText: 'Tripletex',
        back: 'Back to the CV',
        title: 'Tripletex',
        lead: 'One of Norway’s leading cloud accounting systems, used by 150,000 businesses. Part of the Visma group, and where I have worked since 2022.',
        stats: [
            { value: '150,000', label: 'Norwegian businesses use it (2025)' },
            { value: '€140M', label: 'revenue in 2025, up 19% on the year before' },
            { value: '~300', label: 'employees, 135+ of them in product and development' },
            { value: '2002', label: 'founded; part of Visma since 2016' },
        ],
        sections: [
            {
                title: 'What it does',
                body: 'Small and medium-sized businesses and their accountants use Tripletex for bookkeeping, invoicing, payroll, bank, VAT and year-end. It talks directly to Norwegian banks and to the tax authorities. When Visma bought it in 2016 it had about 10,000 customers; now it has fifteen times as many.',
                stats: [],
            },
            {
                title: 'Engineering',
                body: 'A Java core app, with newer parts of the product built as React micro-frontends owned by product teams. Code ships to production many times a day.',
                stats: [
                    { value: '90+', label: 'developers merging code every quarter' },
                    { value: '2,000+', label: 'pull requests merged a month in the two main codebases' },
                    { value: '29', label: 'micro-frontends in one frontend monorepo' },
                    { value: '~10', label: 'frontend production deploys a day' },
                ],
            },
            {
                title: 'Seen from Belgium',
                body: 'Visma, Tripletex’s parent, is one of Europe’s largest software groups, with €2.8 billion in revenue in 2025. In Belgium it is behind names like Yuki, Silverfin and Teamleader. Tripletex plays a similar role in Norway to Yuki here: online accounting for small businesses and the people who keep their books.',
                stats: [],
            },
        ],
        sourcesTitle: 'Sources',
        sourcesNote:
            'Company figures come from the public sources below. The engineering numbers are my own rounded counts from the company’s GitHub, in November 2026.',
        sources: [
            {
                label: 'Brønnøysund Register Centre: annual accounts',
                href: 'https://data.brreg.no/regnskapsregisteret/regnskap/914286018',
            },
            {
                label: 'Brønnøysund Register Centre: company details',
                href: 'https://data.brreg.no/enhetsregisteret/api/enheter/914286018',
            },
            {
                label: 'Visma press release, 150,000 customers (November 2025)',
                href: 'https://publish.ne.cision.com/Release/ViewReleaseHtml/82E61C8B666E36B0',
            },
            { label: 'kode24: Tripletex as an employer', href: 'https://partner.kode24.no/tripletex' },
            {
                label: 'Visma annual report 2025',
                href: 'https://www.visma.com/newsroom/visma-releases-annual-and-sustainability-reports-for-2025-4f71e',
            },
        ],
    },
    email: 'lars.vanderheydt@hotmail.com',
    links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lars-vanderheydt/' },
        { label: 'GitHub', href: 'https://github.com/LarsVanderheydt' },
    ],
    focus: [
        {
            title: 'A pipeline you can trust',
            body: 'Required checks on every PR, a merge queue before main, and tests that give the same answer every time.',
        },
        { title: 'Frontend platform', body: 'Monorepos and shared config every team builds on.' },
        {
            title: 'AI with due diligence',
            body: 'AI that works through my own tools and real data, with me in control of the result.',
        },
    ],
    strengths: [
        {
            title: 'Tests you can rely on',
            body: 'I like tests that are fast and give the same answer every time. When one fails, I look at what actually happened before I touch the code.',
            how: [
                'Playwright traces from the main branch are published, so anyone can open the failure instead of guessing.',
                'Native locators and waiting on state instead of fixed timeouts.',
                'External systems are mocked, so a test doesn’t fail because someone else’s sandbox is down.',
            ],
            proof: 'The core app’s end-to-end suite went from 6.6 to 3.6 minutes. Skipped tests went from 36 to 9: most fixed and running again, a few retired with the team that owns them.',
        },
        {
            title: 'One shared setup instead of copy-paste',
            body: 'When every team solves the same problem on its own, I turn it into one shared setup. Config, the pipeline and lint rules live in one place, and CI checks them so reviewers don’t have to.',
            how: [
                'Every app extends the same TypeScript, ESLint, Prettier, Stylelint and Storybook packages. A fix lands once.',
                'CI caps lint warnings, so the count can only go down.',
                'I review dependency updates every week, so versions stay in line.',
            ],
            proof: 'Adding a new app now means registering it, nothing more. Of the first 81 dependency updates in the monorepo, I reviewed and merged 71.',
        },
        {
            title: 'Strong React, and a critical eye',
            body: 'I know React and its best practices very well, and that is what I bring to a review. I can tell when a PR or an AI suggestion goes against them, and I push back until it’s right.',
            how: [
                'In review I look for the usual React mistakes: effects that aren’t needed, state that should be derived, rendering and keys.',
                'When an AI suggests why something fails, I check it against the trace and the docs, and overrule it when it’s wrong.',
                'I give agents a clear brief with acceptance criteria, and code drafted with them goes through the same lint, type and test checks as everything else I merge.',
            ],
            proof: 'I use agents for a first draft and review every change myself; that let me merge 60 end-to-end PRs in the first three weeks of October 2026, against 19 in all of August.',
        },
        {
            title: 'Building what teams actually use',
            body: 'Product teams are the people I build for. I start from what slows them down, back the proposal with data, and only call it done once they use it.',
            how: [
                'I pitched the monorepo by showing what the old setup cost us: duplicated config, drifting versions and the same fix in every repo. Then we moved one team at a time.',
                'I track which parts of the company’s design system are used where, including old versions and deprecated components, to decide what to fix first.',
                'I teach it too, for example in a two-day frontend course for developers from several offices.',
            ],
            proof: 'In two quarters every micro-frontend moved into one monorepo and onto the shared config, even after the deadline was pulled forward a quarter.',
        },
    ],
    work: [
        {
            title: 'A pipeline teams can trust',
            period: '2026',
            summary:
                'One shared PR and production pipeline for every app in the monorepo, with checks that block a merge instead of only warning.',
            details: [
                'Required on every PR: type-check, ESLint, Stylelint, unit and browser tests, Storybook build and the end-to-end tests for the changed app; a merge queue runs them again before main.',
                'Checks run only for what a change touches: a median of 3 of 47 packages type-checked per PR.',
                'When the merge queue drops a PR, its author gets a direct message with the failing run.',
                'Every page app has a page-load end-to-end test; a unit test fails the build when a new app has none.',
                'Production deploys only what a merge changed and reports it to Slack automatically.',
                'Seven per-app production workflows deleted; deploy notifications now say exactly what shipped.',
                'One PR label spins up a full test environment running that PR’s build.',
            ],
            tags: ['GitHub Actions', 'CI/CD', 'DX'],
        },
        {
            title: 'End-to-end suite from 6.6 to 3.6 minutes',
            period: '2026',
            summary:
                'Took the core accounting app’s Playwright suite from slow and flaky to fast and predictable by fixing tests, not by switching them off.',
            details: [
                'Median main-branch run 6.6 → 3.6 minutes (Aug → Oct 2026).',
                'Skipped tests 36 → 9: most fixed and switched back on, a few retired with the owning team’s agreement.',
                'The test code itself is checked: TypeScript, Prettier and ESLint run on every change, and the risky Playwright rules (missing assertions, forced clicks, un-awaited calls) are errors.',
                'Traces from every main-branch run published so anyone checks the evidence before guessing at a fix.',
            ],
            tags: ['Playwright', 'Testing', 'CI'],
        },
        {
            title: 'One frontend monorepo',
            period: '2025–2026',
            summary:
                'Proposed, got approval for and helped deliver the move of every micro-frontend into one monorepo in two quarters, on a deadline that was pulled forward.',
            details: [
                'Pitched the problem to the CTO panel: separate pipelines per team, duplicated config, drifting versions and the same fix made in every repo. Approved.',
                'Scoped it down on purpose: no big bang, one team at a time, short-term wins first.',
                '25 micro-frontends and 14 shared packages migrated with their git history; nine of the migrations were mine, the largest at 1,400+ files.',
                'Leadership pulled the deadline forward a full quarter. We still made it, with every app moved in two quarters.',
                'Before it: one shared TypeScript, Vite, Vitest, ESLint and Playwright config library every micro-frontend extended, 10 versioned releases.',
                'After it: ESLint, Prettier, TypeScript, Storybook and Stylelint packages adopted by every app, with dependency updates reviewed weekly.',
            ],
            tags: ['Monorepo', 'pnpm', 'Turborepo', 'Tooling'],
        },
        {
            title: 'Product features for the bank team',
            period: '2022–2026',
            summary:
                'Built user-facing bank features end to end in React and Java, first as a developer and then as the team’s tech lead.',
            details: [
                'Rebuilt bank reconciliation, matching bank transactions to the bookkeeping, on the company’s design system.',
                'Added features to the open-banking (PSD2) bank integration, and maintained and extended Autopay, the file-based integration Norwegian banks use for payments and statements.',
                'Replaced legacy JSP pages with React and Java, built for long-term maintenance.',
                'Set up the banking micro-frontend the new bank features are built in, from scratch.',
                'Made effort and impact explicit, so product could decide on tech priorities.',
            ],
            tags: ['React', 'Java', 'Product', 'Design system'],
        },
        {
            title: 'Deterministic bank testing',
            period: '2024–2025',
            summary:
                'Mocked every bank API the product talks to, so payments can be tested end to end on any machine and in CI.',
            details: [
                'Mocks per bank, payment provider, FX payments and reconciliation, in one Docker image.',
                'Special payment references pick the outcome, booked or rejected, so tests never flake on a sandbox.',
                'The core app’s end-to-end suite runs against any micro-frontend’s branch, full stack in Docker.',
            ],
            tags: ['Mocking', 'Docker', 'E2E'],
        },
        {
            title: 'Teaching and hiring',
            period: '2024–now',
            summary:
                'Co-created and ran a two-day frontend course for developers across offices, and interviewed for the platform team.',
            details: [
                'Ten topics: TypeScript, CSS, React, i18n, data fetching, Storybook, Playwright, micro-frontends, accessibility and shared utilities.',
                'Technical interviews for the frontend platform team, leading to one hire.',
            ],
            tags: ['Enablement', 'Mentoring'],
        },
    ],
    ai: {
        intro: 'I use Claude Code every day to explore ideas faster and take on repetitive work, so my time goes to the decisions.',
        practices: [
            {
                title: 'Deterministic data first',
                body: 'The AI works through tools I build, which give it real data such as test traces and design system usage. What it suggests is backed by those numbers and checked against them, never taken on trust.',
            },
            {
                title: 'Not AI on everything',
                body: 'Where a script or a query gives the answer, that is what runs. The aim is tooling that stays cost-efficient, lasts, and scales without adding more resources.',
            },
        ],
    },
    roles: [
        {
            company: 'Tripletex',
            location: 'Oslo, Norway',
            title: 'Platform Engineer',
            period: '2026–now',
            summary:
                'Tripletex (Visma group) is a Norwegian cloud accounting platform used by 150,000+ businesses: a Java core app, with newer parts of the product built as React micro-frontends owned by product teams. A platform team with shared ownership of the frontend baseline: the core app’s frontend and a monorepo that has since grown to 29 micro-frontends and 15 shared packages.',
            details: [
                'Required checks and a merge queue on every PR: type-check, lint, unit, browser and end-to-end tests',
                'Core app’s end-to-end suite 6.6 → 3.6 minutes; skipped tests 36 → 9',
                'Dependency and security updates; every third-party CI action pinned to a commit',
                'Product teams supported on the company’s design system',
            ],
        },
        {
            company: 'Tripletex',
            location: 'Oslo, Norway',
            title: 'Tech Lead, Bank',
            period: '2023–2026',
            summary:
                'The bank team’s tech lead, shipping product features end to end in React and Java. Led the move from legacy JSP to React and Java, built for long-term maintenance.',
            details: [
                'Features added to the open-banking (PSD2) bank integration',
                'Autopay maintained and extended: the file-based integration Norwegian banks use for payments and statements',
                'Bank reconciliation rebuilt on the company’s design system',
                'Banking micro-frontend set up from scratch, from build to error handling',
                'Effort and impact made explicit, so product could set tech priorities',
                'AI introduced in the team, with guardrails',
            ],
        },
        {
            company: 'Tripletex',
            location: 'Oslo, Norway',
            title: 'Developer, Bank',
            period: '2022–2023',
            summary:
                'Product features for the bank team in React and Java, replacing legacy JSP with maintainable, tested code.',
            details: [],
        },
        {
            company: 'Bouwsoft',
            location: 'Meetkerke, Belgium',
            title: 'Web App Developer',
            period: '2019–2022',
            summary: 'Product features and maintenance in an Ionic Angular app.',
            details: [],
        },
        {
            company: 'D’M&S',
            location: 'Bruges, Belgium',
            title: 'Front-End Developer',
            period: '2018–2019',
            summary: 'Drupal 8 theming for client websites.',
            details: [],
        },
    ],
    skills: [
        {
            group: 'Core',
            items: [
                {
                    name: 'TypeScript',
                    detail: 'Strict mode in every app, from one shared config.',
                },
                {
                    name: 'React',
                    detail: 'A very good understanding of React and its best practices, which I lean on in every review.',
                },
                { name: 'HTML & CSS', detail: 'Semantic markup, design tokens and shared Stylelint rules.' },
                { name: 'Accessibility', detail: 'Taught it in the frontend course and check for it in reviews.' },
            ],
        },
        {
            group: 'Platform & quality',
            items: [
                {
                    name: 'GitHub Actions',
                    detail: 'Built the shared PR and production pipeline for 29 micro-frontends. It only deploys what changed.',
                },
                {
                    name: 'pnpm & Turborepo',
                    detail: 'Helped set up the monorepo, now 29 micro-frontends and 15 shared packages.',
                },
                { name: 'Playwright', detail: 'Debugging from traces, native locators, waiting on state.' },
                { name: 'Storybook', detail: 'Component docs and interaction tests, built on every PR.' },
                {
                    name: 'Vite & Vitest',
                    detail: 'One shared build and test config, with unit and browser tests in CI.',
                },
            ],
        },
        {
            group: 'AI-assisted engineering',
            items: [
                { name: 'Claude Code', detail: 'Every day, with my own agents, skills and hooks.' },
                { name: 'Agents & skills', detail: 'Each agent has its own role, a brief and acceptance criteria.' },
                { name: 'Hooks', detail: 'Checks that run while an agent works.' },
                { name: 'MCP', detail: 'Tools I build that give the AI deterministic data, instead of guesses.' },
            ],
        },
        {
            group: 'Also',
            items: [
                {
                    name: 'Java & Spring Boot',
                    detail: 'Comfortable adding features to an existing backend; my depth and best-practice knowledge are in frontend.',
                },
                { name: 'Docker', detail: 'Full-stack end-to-end runs and mocked bank integrations.' },
            ],
        },
    ],
    education: [
        { school: 'Howest', degree: 'Bachelor, Digital Design & Development (Devine)', period: '2015–2018' },
        {
            degree: 'Secondary school, Electricity, with a specialisation year in green energy (wind turbines)',
            period: '2015',
        },
    ],
    languages: ['Dutch (native)', 'English (fluent)', 'Norwegian (working)'],
    personal: [
        { label: 'Home', value: 'Grew up in Ostend, Belgium. Living in Oslo since 2022.' },
        { label: 'Sport', value: 'CrossFit since 2024, to stay active.' },
        {
            label: 'Board games',
            value: 'My collection on BoardGameGeek',
            href: 'https://boardgamegeek.com/collection/user/Lsvt?subtype=boardgame&own=1&ff=1',
        },
    ],
};

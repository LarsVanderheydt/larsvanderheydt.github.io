import { siteUrl } from '../routing/siteLink';
import type { Cv } from './cv';

export const en: Cv = {
    languageName: 'English',
    labels: {
        skipLink: 'Skip to content',
        introduction: 'Introduction',
        sections: 'Sections',
        topics: 'Topics',
        education: 'Education',
        languages: 'Languages',
        darkMode: 'Dark mode',
        lightMode: 'Light mode',
        downloadCv: 'Download CV (PDF)',
        otherLanguageCv: 'Nederlandstalig cv (PDF)',
        contact: 'Contact',
        newTab: 'opens in a new tab',
        mainNav: 'Main',
        home: 'Home',
        about: 'About',
        cv: 'CV',
        backToProjects: 'Back to projects',
        projectHow: 'How it works',
        builtWith: 'Built with',
        readMore: 'Read more about',
        otherProjects: 'Other projects',
        enlarge: 'Enlarge',
        close: 'Close',
        previousScreenshot: 'Previous',
        nextScreenshot: 'Next',
    },
    sections: {
        experience: { nav: 'Experience', title: 'Experience' },
        work: { nav: 'Work', title: 'Selected work' },
        projects: { nav: 'Projects', title: 'Projects' },
        strengths: { nav: 'Strengths', title: 'What I am good at' },
        skills: { nav: 'Skills', title: 'Skills' },
        ai: { nav: 'AI', title: 'How I work with AI' },
        personal: { nav: 'Personal', title: 'Personal' },
    },
    name: 'Lars Vanderheydt',
    role: 'Software Engineer, developer platform and AI tooling',
    status: { employer: 'Visma group', move: 'moving to Flanders' },
    location: 'Oslo, Norway',
    pitch: 'I make large codebases safer to change: the checks, tooling and AI workflows that let product teams ship faster with fewer surprises.',
    intro: 'Eight years building software, the last four at Tripletex, part of the Visma group. Tech lead of the bank team first, in a heavy banking and accounting domain; now I look after the setup and pipeline every team builds on.',
    home: {
        meta: {
            title: 'Lars Vanderheydt, Software Engineer',
            description:
                'Software engineer based in Oslo, Norway, moving to Flanders, Belgium. Works on build pipelines, test tooling, a design system and tools that read a codebase’s git history.',
        },
        eyebrow: 'Software engineer',
        headline: 'I build pipelines and tooling a team can trust, so they ship with confidence.',
        intro: [
            'I work on the part of software most people notice only when it breaks: the checks before a merge, tests that give the same answer every time, failures you can read. On the side I build ',
            { text: 'a design system', href: '/projects/lsvt-ui/' },
            ' and tools that answer questions about a codebase from its own history. ',
            { text: 'Based in Oslo, moving to Flanders', href: '/about/' },
            '.',
        ],
        dialog: {
            question: 'Software engineer. Want the CV?',
            projects: 'See projects',
            cv: 'Read my CV',
            legend: 'Rewind this dialog',
            close: 'Close, back to Tokens',
        },
        eras: {
            bevel: { label: 'Bevelled', caption: 'Press it hard. Buttons used to push back.' },
            gloss: { label: 'Glossy', caption: 'The button looks wet. That was on purpose.' },
            flat: { label: 'Flat', caption: 'Is it a button? Hard to tell.' },
            tokens: {
                label: 'Tokens',
                caption: 'This one takes its colours from the page. Switch the theme and it follows.',
            },
        },
        doDont: {
            title: 'Do and don’t',
            lead: [
                'The format comes from the docs pages of ',
                { text: 'my component library', href: 'https://larsvanderheydt.github.io/storybook/' },
                '.',
            ],
            doTitle: 'Do',
            dos: [
                ['Make the build fail when a rule matters.'],
                ['Put a lint rule in the shared config, so every app gets it.'],
                [{ text: 'Count the usages', href: '/projects/text-pulse/' }, ' before deleting anything.'],
            ],
            dontTitle: 'Don’t',
            donts: [
                ['Add a warning nobody will read.'],
                [{ text: 'Copy a component', href: '/projects/ds-pulse/' }, ' into your app to change one colour.'],
                [
                    'Merge code from an agent before someone has ',
                    { text: 'read the diff', href: '/projects/agent-review-pipeline/' },
                    '.',
                ],
            ],
        },
        contact: { copy: 'Copy email', copied: 'Copied', copyFailed: 'Copy failed, select the address' },
        agents: {
            title: 'For agents',
            body: 'If you read this site with a language model, these two files have my CV and a short text about each project, in plain text.',
            summaryFile: 'A short summary, with links.',
            cvFile: 'The full CV.',
        },
        sidebar: 'Reviewers and checks',
        reviewers: {
            title: 'Reviewers',
            author: {
                name: 'LarsVanderheydt',
                role: 'Author',
                href: 'https://github.com/LarsVanderheydt',
                linkLabel: 'LarsVanderheydt on GitHub',
            },
            team: { name: 'recruiting-team', role: 'Any team, really', state: 'Review requested' },
        },
        checks: {
            title: 'Checks',
            passed: 'All checks have passed',
            href: 'https://github.com/LarsVanderheydt/larsvanderheydt.github.io/actions',
            reasons: {
                TypeScript: 'Catches the wrong kind of value before the code runs.',
                Lint: 'Catches what a reviewer would otherwise have to point out.',
                Format: 'No spacing debates in review.',
                'Unit tests': 'Each function still does what it says.',
                'Storybook tests': 'Components are tested in a real browser.',
                Build: 'No build, no deploy.',
            },
        },
    },
    about: {
        meta: {
            title: 'About · Lars Vanderheydt',
            description: 'Where I’ve lived and where I’ve been so far, on a globe, and my favourite board games.',
        },
        lead: 'I grew up in Ostend, on the Belgian coast. I’ve lived in Oslo since 2022, and in 2027 I’m moving back to Flanders. This page is about what I do when I’m not working: discovering new places and playing a lot of board games.',
        placesTitle: 'Places',
        placesIntro: 'Where I’ve lived and where I’ve been so far. Pick a place or a trip to see it on the map.',
        regions: { norway: 'Norway', belgium: 'Belgium', europe: 'Rest of Europe', america: 'North America' },
        names: {
            ostend: 'Ostend',
            oslo: 'Oslo',
            'aix-en-provence': 'Aix-en-Provence',
            amsterdam: 'Amsterdam',
            antwerp: 'Antwerp',
            belgrade: 'Belgrade',
            bergen: 'Bergen',
            bruges: 'Bruges',
            brussels: 'Brussels',
            copenhagen: 'Copenhagen',
            crete: 'Crete',
            dinant: 'Dinant',
            dublin: 'Dublin',
            edinburgh: 'Edinburgh',
            ghent: 'Ghent',
            leuven: 'Leuven',
            london: 'London',
            miami: 'Miami',
            orland: 'Ørland',
            orlando: 'Orlando',
            paris: 'Paris',
            prague: 'Prague',
            rotterdam: 'Rotterdam',
            timisoara: 'Timișoara',
            tromso: 'Tromsø',
            waterloo: 'Waterloo',
            trolltunga: 'Trolltunga',
            gudvangen: 'Gudvangen',
            kaupanger: 'Kaupanger',
            balestrand: 'Balestrand',
            'tveit-camping': 'Tveit Camping',
            senja: 'Senja',
        },
        countries: {
            ostend: 'Belgium',
            oslo: 'Norway',
            'aix-en-provence': 'France',
            amsterdam: 'Netherlands',
            antwerp: 'Belgium',
            belgrade: 'Serbia',
            bergen: 'Norway',
            bruges: 'Belgium',
            brussels: 'Belgium',
            copenhagen: 'Denmark',
            crete: 'Greece',
            dinant: 'Belgium',
            dublin: 'Ireland',
            edinburgh: 'Scotland',
            ghent: 'Belgium',
            leuven: 'Belgium',
            london: 'England',
            miami: 'Florida, USA',
            orland: 'Norway',
            orlando: 'Florida, USA',
            paris: 'France',
            prague: 'Czechia',
            rotterdam: 'Netherlands',
            timisoara: 'Romania',
            tromso: 'Norway',
            waterloo: 'Belgium',
        },
        livedNotes: { ostend: 'grew up here', oslo: 'living here since 2022' },
        favouriteSpot: {
            place: 'oslo',
            name: 'Spilloteket',
            note: 'favourite place',
            text: 'My favourite place in Oslo. I’m there regularly with friends, to drink a beer and nerd away on new games.',
        },
        trips: {
            west: {
                name: 'Road trip in western Norway',
                how: 'By car, with tents.',
                and: 'and',
                back: 'back to Bergen',
            },
            senja: { name: 'Senja, from Tromsø', hiked: 'Hiked' },
        },
        globe: {
            canvas: 'Globe with a pin on every place in the list',
            viewsLabel: 'Show on the map',
            views: {
                europe: 'Europe',
                norway: 'Norway',
                belgium: 'Belgium',
                america: 'North America',
                globe: 'Whole globe',
            },
            pause: 'Pause',
            turn: 'Turn',
            tripsLabel: 'Trips in Norway',
            openTrip: { west: 'Open the road trip', senja: 'Open the Senja trip' },
            tripNames: { west: 'Road trip', senja: 'Senja' },
            stop: 'stop',
            of: 'of',
            backIn: 'Back in',
            endOfTrip: 'end of the trip',
            previous: 'Previous',
            next: 'Next',
            notExact: 'Not the exact route.',
            dragHint: 'Drag to turn the globe.',
            outsideEurope: 'places are outside Europe.',
        },
        games: {
            title: 'Board games',
            intro: 'My biggest hobby. These are my five favourites, and why.',
            why: {
                'dune-uprising': 'Every small decision matters. You have to be strict about what you want to do.',
                seti: 'Squeezing a lot out of very little is so satisfying. There are several ways to win and no direct conflict, but everyone changes the board, so you have to be ready to pivot.',
                'castles-of-burgundy': 'Relaxing and not too hard to get into. This edition is also beautifully made.',
                harmonies: 'My cosy game for playing alone. It’s cute and relaxing, and every setup is different.',
                'got-five':
                    'What my girlfriend and I play after a long day. A bit like bingo: not much thinking needed.',
            },
            collection: [
                {
                    text: 'See which ones I own',
                    href: 'https://boardgamegeek.com/collection/user/Lsvt?subtype=boardgame&own=1&ff=1',
                },
                ' on BoardGameGeek.',
            ],
            otherTitle: 'I’d love to play these more, but I’m out of time, energy or table space right now',
        },
    },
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
    strengths: [
        {
            title: 'Tests you can rely on',
            body: 'I like tests that are fast and give the same answer every time. When one fails, I look at what actually happened before I touch the code.',
            how: [
                'Playwright traces from the main branch are published, so anyone can open the failure instead of guessing.',
                'Native locators and waiting on state instead of fixed timeouts.',
                'External systems are mocked, so a test doesn’t fail because someone else’s sandbox is down.',
            ],
            proof: 'The core app’s Playwright suite went from 6.6 to 3.6 minutes. Skipped tests went from 36 to 9: most fixed and running again, a few retired with the team that owns them.',
        },
        {
            title: 'One shared setup instead of copy-paste',
            body: 'When every team solves the same problem on its own, I turn it into one shared setup. Config, the pipeline and lint rules live in one place, and CI checks them so reviewers don’t have to.',
            how: [
                'Every app extends the same TypeScript, ESLint, Prettier, Stylelint and Storybook packages. A fix lands once.',
                'CI caps lint warnings, so the count can only go down.',
                'I review dependency updates every week, so versions stay in line.',
            ],
            proof: 'Adding a new app now means registering it, nothing more.',
        },
        {
            title: 'Strong React, and a critical eye',
            body: 'I know React and its best practices very well, and that is what I bring to a review. I can tell when a PR or an AI suggestion goes against them, and I push back until it’s right.',
            how: [
                'In review I look for the usual React mistakes: effects that aren’t needed, state that should be derived, rendering and keys.',
                'When an AI suggests why something fails, I check it against the trace and the docs, and overrule it when it’s wrong.',
                'I give agents a clear brief with acceptance criteria, and code drafted with them goes through the same lint, type and test checks as everything else I merge.',
            ],
            proof: 'I use AI agents for a first draft. I write the brief, read the diff and decide what merges; the Agent review pipeline project shows how.',
        },
    ],
    work: [
        {
            title: 'Checks that block a bad merge',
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
            pdf: {
                title: 'Checks that block a bad merge',
                bullets: [
                    'Required on every PR: type-check, ESLint, Stylelint, unit and browser tests, Storybook build and the end-to-end tests for the changed app; a merge queue runs them again before main',
                    'Checks run only for what a change touches: a median of 3 of 47 packages type-checked per PR',
                    'When the merge queue drops a PR, its author gets a direct message with the failing run',
                    'Every page app has a page-load end-to-end test; a unit test fails the build when a new app has none',
                ],
            },
        },
        {
            title: 'Core app’s Playwright suite from 6.6 to 3.6 minutes',
            period: '2026',
            summary:
                'Took the core accounting app’s Playwright suite from slow and flaky to fast and predictable by fixing the tests themselves.',
            details: [
                'Median main-branch run 6.6 → 3.6 minutes (Aug → Oct 2026).',
                'Skipped tests 36 → 9: most fixed and switched back on, a few retired with the owning team’s agreement.',
                'The test code itself is checked: TypeScript, Prettier and ESLint run on every change, and the risky Playwright rules (missing assertions, forced clicks, un-awaited calls) are errors.',
                'Traces from every main-branch run published so anyone checks the evidence before guessing at a fix.',
            ],
            tags: ['Playwright', 'Testing', 'CI'],
            pdf: {
                title: 'Browser tests of the core app: 6.6 to 3.6 minutes per run',
                bullets: [
                    'Playwright suite for the core accounting app: median main-branch run from 6.6 to 3.6 minutes (Aug to Oct 2026)',
                    'Skipped tests from 36 to 9: most fixed and switched back on, a few retired with the owning team’s agreement',
                    'The test code itself is checked: TypeScript, Prettier and ESLint on every change, with the risky Playwright rules as errors',
                ],
            },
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
            pdf: {
                title: 'One frontend monorepo',
                bullets: [
                    'Proposed it and got it approved; every micro-frontend moved in two quarters, on a deadline that was pulled forward',
                    'Now 29 micro-frontends and 15 shared packages on one shared setup and pipeline',
                ],
            },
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
            pdf: {
                title: 'Teaching',
                bullets: ['Co-created and ran a two-day frontend course for developers across offices'],
            },
        },
    ],
    projects: {
        intro: 'Four things I built and use myself: a design system, two trackers that show how a design system and UI text are used across a large codebase, and the setup I use to build software with AI agents. Each one replaces a guess with an answer, so a cleanup or a change can go ahead without risk.',
        items: [
            {
                id: 'lsvt-ui',
                name: '@lsvt/ui',
                kind: 'Design system',
                period: '2026',
                home: {
                    lead: 'My view on how a company should build its design system: opinionated, but flexible. The design system team has the final say, so the whole app stays consistent.',
                    body: [
                        'I wanted to test how that works when the code is mostly written with an AI assistant. An assistant can’t ask a colleague when to use a component, so each one ships a rules page, and a linter enforces most rules.',
                    ],
                    link: 'How @lsvt/ui works',
                },
                cvLine: 'React component library on npm, with a rules page for every component.',
                what: 'A React component library with its own Storybook, tests and a rules page for every component, published on npm under the MIT licence.',
                how: [
                    {
                        title: 'One rules page per component',
                        body: 'Each page says when to use the component, when not to, and how to label it. The rules ship with every release, so an app reads the rules for the version it installed.',
                    },
                    {
                        title: 'Rules a linter enforces',
                        body: 'Most rules come with an ESLint or Stylelint check, so breaking one shows up in the editor instead of in review.',
                    },
                    {
                        title: 'Stories that test themselves',
                        body: 'Every state is a Storybook story with an interaction test that runs in a real browser, so a broken state fails the build.',
                    },
                    {
                        title: 'Contrast measured, not guessed',
                        body: 'Each docs page lists the contrast of the component’s text on its fill in every theme, computed from the theme tokens.',
                    },
                ],
                fact: { value: '22', label: 'components, each with stories, tests and a rules page' },
                tags: [
                    'React',
                    'TypeScript',
                    'Storybook',
                    'Vitest',
                    'ESLint and Stylelint plugins',
                    'CSS custom properties',
                ],
                screenshots: [
                    {
                        src: '/projects/lsvt-ui-overview.png',
                        alt: 'The @lsvt/ui overview in Storybook: coverage counts and a live render of each component',
                        placeholder: 'Screenshot: the @lsvt/ui overview in Storybook',
                        caption:
                            'The overview in Storybook: every component with a live render, and whether its docs page, rules, stories and tests are in place.',
                    },
                    {
                        src: '/projects/lsvt-ui-button.png',
                        alt: 'The Button docs page in the @lsvt/ui Storybook: the import line, the path to its agent rules file and a live example',
                        placeholder: 'Screenshot: the Button docs page in the @lsvt/ui Storybook',
                        caption:
                            'Button’s docs page: the import, its agent rules file, and the component in a real layout.',
                    },
                ],
                links: [
                    {
                        label: 'Browse the components in Storybook',
                        href: 'https://larsvanderheydt.github.io/storybook/',
                    },
                    { label: 'See the package on GitHub', href: 'https://github.com/LarsVanderheydt/lsvt-ui' },
                ],
            },
            {
                id: 'ds-pulse',
                name: 'ds-pulse',
                kind: 'Design-system analytics',
                period: '2026',
                home: {
                    lead: 'How does a design system team know it is on the right track?',
                    body: [
                        'ds-pulse reads the git history and counts where each component is used, and where people work around it. Because it reads the whole history, it shows whether a component was used and then dropped, or never used at all.',
                        'Every number is a query on stored data. No AI model computes or scores anything, so the same history always gives the same answer.',
                    ],
                    link: 'How ds-pulse works',
                },
                cvLine: 'Measures how a design system is adopted, from the git history.',
                what: 'Measures how a design system is adopted across a company’s git history, commit by commit, so you can see where adoption grows, stalls or gets worked around.',
                how: [
                    {
                        title: 'Built from git history',
                        body: 'It walks the main branch commit by commit and records every use of a design-system component: its props, file, app and pull request. Renamed files keep their history.',
                    },
                    {
                        title: 'Four signals',
                        body: 'Adoption ratio against home-made components, version drift behind the latest release, use of deprecated parts, and hack signals such as style overrides and local copies.',
                    },
                    {
                        title: 'Deterministic numbers',
                        body: 'Every number is a query on stored data. No AI model computes or scores anything, so the same history always gives the same answer.',
                    },
                    {
                        title: 'One store, many ways in',
                        body: 'A web console, a JSON API, SQL and an MCP server read the same data, so an editor or an AI assistant can ask it questions too. Another company or design system is one config file.',
                    },
                ],
                tags: ['TypeScript', 'Bun', 'Postgres', 'MCP', 'Git'],
                screenshots: [
                    {
                        src: '/projects/ds-pulse-overview.png',
                        alt: 'The ds-pulse overview, with demo data: a ranked action list above the adoption, hacks and version drift numbers',
                        placeholder: 'Screenshot: the ds-pulse overview, demo data',
                        caption:
                            'The overview: a ranked action list of what to migrate, plus adoption, hacks and version drift.',
                    },
                    {
                        src: '/projects/ds-pulse-component.png',
                        alt: 'A component’s page in ds-pulse, with demo data',
                        placeholder: 'Screenshot: a component’s page in ds-pulse, demo data',
                        caption: 'A component’s page: its deprecations, which apps use it, and at which release.',
                    },
                    {
                        src: '/projects/ds-pulse-consumers.png',
                        alt: 'The ds-pulse consumers page, with demo data: each release with its changes and the apps on it',
                        placeholder: 'Screenshot: the ds-pulse consumers page, demo data',
                        caption:
                            'Releases and the apps on them: what each release changed and who has not picked it up.',
                    },
                ],
                note: 'The code is private; the screenshots show demo data.',
            },
            {
                id: 'text-pulse',
                name: 'text-pulse',
                kind: 'UI text analytics',
                period: '2026',
                home: {
                    lead: 'Nobody dares to delete a text key: it might be built from parts at runtime, so unused text piles up and still gets translated.',
                    body: [
                        'text-pulse shows where each key is used, imported or built, and grades every unused key as safe to delete or one to check first. It also counts the places no tool can read, so an unused verdict says how far to trust it.',
                    ],
                    link: 'How text-pulse works',
                },
                cvLine: 'Finds UI text keys that nothing uses any more.',
                what: 'The sibling of ds-pulse for UI text: shows where each text key is used, imported or built, and which keys nothing uses any more.',
                how: [
                    {
                        title: 'Reads code like a compiler',
                        body: 'It parses TypeScript, Java and JSP, and follows a key built from parts through its types, so a key made from a known set of values still counts as used.',
                    },
                    {
                        title: 'A verdict with its confidence',
                        body: 'Each key is used, built from parts, stored in a database column, or unused. Every project also gets a count of the places no tool can read, so an unused verdict says how far to trust it.',
                    },
                ],
                tags: ['TypeScript', 'Bun', 'Postgres', 'TypeScript compiler API', 'tree-sitter'],
                screenshots: [
                    {
                        src: '/projects/text-pulse-overview.png',
                        alt: 'The text-pulse overview, with demo data: key counts per repository and a table of projects',
                        placeholder: 'Screenshot: the text-pulse overview, demo data',
                        caption: 'Every repository’s keys, how many are approved, and how many are safe to delete.',
                    },
                    {
                        src: '/projects/text-pulse-keys.png',
                        alt: 'The text-pulse key usage view, with demo data',
                        placeholder: 'Screenshot: text-pulse key usage view, demo data',
                        caption:
                            'One project’s keys: 16 unused, 9 safe to delete and 7 to check first, each with the reason.',
                    },
                ],
                note: 'The code is private; the screenshots show demo data.',
            },
            {
                id: 'agent-review-pipeline',
                name: 'Agent review pipeline',
                kind: 'AI development workflow',
                period: '2026',
                home: {
                    lead: 'How I work with AI coding agents. Code nobody checked is a risk, not a saving.',
                    body: [
                        'I wanted the speed and to stay in control of my work. So work starts from a brief I write, and I read the diff before anything merges. When the setup gets something wrong, I fix the setup, so the same mistake does not come back.',
                    ],
                    link: 'How the pipeline works',
                },
                cvLine: 'My own setup for building software with AI coding agents.',
                what: 'My own setup for building software with AI coding agents. I write the brief; agents plan, build and try to break the change; nothing merges until the checks pass and I have reviewed it.',
                how: [
                    {
                        title: 'A brief, then a plan',
                        body: 'A planning agent reads the code my brief touches and turns it into numbered asks, plus what is out of scope. The result is checked against that list, so a skipped ask cannot pass unnoticed.',
                    },
                    {
                        title: 'A second agent tries to break it',
                        body: 'A separate agent reruns lint, types and tests, then reads the change against the plan and looks for faults. A fault sends the work back to be fixed; after two rounds it stops and comes to me.',
                    },
                    {
                        title: 'Each change in its own copy',
                        body: 'Agents work on a separate branch, in their own copy of the code, so nothing touches my working copy until I merge it.',
                    },
                    {
                        title: 'No guessing',
                        body: 'A check built into the agent tool stops any agent, and my own assistant, from handing back work that says “should work” or “probably”. It must run the check, or name what cannot be checked and what would settle it.',
                    },
                    {
                        title: 'It learns from its mistakes',
                        body: 'After each piece of work, a short write-up records what went wrong and what each agent learned. The next brief starts from those notes.',
                    },
                ],
                tags: ['Claude Code', 'TypeScript', 'Bun', 'Git', 'Vitest', 'Playwright'],
                flow: {
                    title: 'From brief to merge',
                    steps: [
                        { owner: 'me', ownerLabel: 'Me', name: 'Brief', body: 'I write what should change, and why.' },
                        {
                            owner: 'agent',
                            ownerLabel: 'AI agent',
                            name: 'Plan',
                            body: 'Reads the code and lists what to do and what not.',
                        },
                        {
                            owner: 'agent',
                            ownerLabel: 'AI agent',
                            name: 'Build',
                            body: 'Writes the change on its own branch.',
                        },
                        {
                            owner: 'agent',
                            ownerLabel: 'AI agent',
                            name: 'Try to break it',
                            body: 'A second agent looks only for what is wrong.',
                        },
                        {
                            owner: 'auto',
                            ownerLabel: 'Automated',
                            name: 'Checks',
                            body: 'Lint, types, unit and end-to-end tests.',
                        },
                        {
                            owner: 'me',
                            ownerLabel: 'Me',
                            name: 'Review and merge',
                            body: 'I read the diff and decide if it goes in.',
                        },
                    ],
                    loop: {
                        from: 3,
                        to: 6,
                        text: 'Anything wrong goes back to Build: a fault the second agent finds, a failing check, or my review.',
                    },
                    caption:
                        'I own the first and the last step. In between, the work is checked by a second agent and by the same tests as code I write by hand.',
                },
                note: 'The code is private.',
            },
        ],
    },
    ai: {
        intro: 'I use Claude Code every day to explore ideas faster and take on repetitive work, so my time goes to the decisions. I review every change and own the result.',
        practices: [
            {
                title: 'Deterministic data first',
                body: 'The AI works through tools I build, which give it real data such as test traces and design system usage, never guesses.',
            },
            {
                title: 'Not AI on everything',
                body: 'Where a script or a query gives the answer, that is what runs. The aim is tooling that stays cost-efficient and lasts.',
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
                'The platform team owns the shared setup and the PR and production pipeline that every product team builds on, across 29 micro-frontends. I raise its standard, keep the pipeline secure and reliable, and build the tooling that helps teams move off legacy code and ship with confidence. I build with AI agents every day, and I review every change and own what merges.',
            details: [
                'Raise the engineering standard across teams: one shared setup for TypeScript, linting, testing and builds',
                'Keep the PR and production pipeline secure and reliable, so every team can merge and deploy with confidence',
                'Build the tooling that helps teams move off legacy code',
                'Dependency and security updates across npm packages and CI actions',
                'Support product teams on the company’s design system',
            ],
        },
        {
            company: 'Tripletex',
            location: 'Oslo, Norway',
            title: 'Tech Lead, Bank',
            period: '2023–2026',
            summary:
                'Tech lead of the bank team, which owns the bank integrations: open banking (PSD2) through ZTL and file-based Autopay. Complex bank systems in a heavy domain, from setup and onboarding to consents, payments and reconciliation against the accounts. I helped shape the roadmap so cleanup and innovation were planned next to new product features, and helped the team build them.',
            details: [
                'Help define the roadmap with product: cleanup, innovation and new features planned side by side',
                'Scope features with the product manager and team lead, weighing build time against customer value',
                'Build new bank features with the team, end to end in React and Java',
                'Lead the move from legacy JSP to React and Java, built for long-term maintenance',
                'Introduce AI in the team, with guardrails',
            ],
        },
        {
            company: 'Tripletex',
            location: 'Oslo, Norway',
            title: 'Developer, Bank',
            period: '2022–2023',
            summary:
                'Built new bank features in React and Java for the bank team, and learned the banking and accounting domain behind them: how payments, consents and reconciliation work between a bank and the books.',
            details: [],
        },
        {
            company: 'Bouwsoft',
            location: 'Meetkerke, Belgium',
            title: 'Web App Developer',
            period: '2019–2022',
            summary:
                'Web team of three developers for the company’s accounting software: moved features from the on-premise app to the web and mobile, in Ionic Angular and TypeScript.',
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
            pdfLine: 'TypeScript (strict, one shared config) · React · HTML & CSS · Accessibility',
            items: [
                {
                    name: 'TypeScript',
                    detail: 'Strict mode in every app, from one shared config.',
                },
                {
                    name: 'React',
                    detail: 'A very good understanding of React and its best practices, which I lean on in every review.',
                },
                { name: 'Angular (before)', detail: 'Ionic Angular and TypeScript at Bouwsoft, for web and mobile.' },
                { name: 'HTML & CSS', detail: 'Semantic markup, design tokens and shared Stylelint rules.' },
                { name: 'Accessibility', detail: 'Taught it in the frontend course and check for it in reviews.' },
            ],
        },
        {
            group: 'Platform & quality',
            pdfLine: 'GitHub Actions · pnpm & Turborepo · Playwright · Storybook · Vite & Vitest',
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
            pdfLine:
                'Claude Code daily, with my own agents, skills and hooks; I review every change and own the result',
            items: [
                { name: 'Claude Code', detail: 'Every day, with my own agents, skills and hooks.' },
                { name: 'Agents & skills', detail: 'Each agent has its own role, a brief and acceptance criteria.' },
                { name: 'Hooks', detail: 'Checks that run while an agent works.' },
                { name: 'MCP', detail: 'Tools I build that give the AI deterministic data, instead of guesses.' },
            ],
        },
        {
            group: 'Also',
            pdfLine: 'Java & Spring Boot · Docker · Angular (Ionic)',
            items: [
                {
                    name: 'Java & Spring Boot',
                    detail: 'Built bank features end to end, React to Java; my deepest knowledge is in TypeScript and React.',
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
    pdf: {
        headings: {
            profile: 'Profile',
            experience: 'Experience',
            work: 'Selected work',
            skills: 'Skills',
            education: 'Education',
        },
        lineLabels: { contact: 'Contact', languages: 'Languages', coreSkills: 'Core skills' },
        status: 'Visma group (Tripletex, Oslo) · moving to Flanders',
        profile:
            'Software engineer with eight years of experience. At Tripletex I raise the standard of the shared setup every product team builds on and keep the pipeline that checks their work secure and reliable, so teams ship with confidence. I work with AI agents every day, through my own review pipeline, and own every change that merges. Before that I was tech lead of the bank team: complex bank integrations in a heavy domain, with cleanup and innovation planned next to new features, built in React and Java. TypeScript first: React today, Angular before.',
        coreSkills: [
            'TypeScript',
            'React',
            'Angular',
            'GitHub Actions',
            'Playwright',
            'pnpm & Turborepo',
            'Vite & Vitest',
            'Storybook',
            'Java & Spring Boot',
        ],
        employer: {
            company: 'Tripletex',
            group: 'part of the Visma group',
            note: 'Cloud accounting for 150,000+ businesses: a Java core app, with 29 React micro-frontends in a separate frontend monorepo.',
        },
        siteUrl,
        projects: {
            label: 'Projects',
            line: 'A design system (@lsvt/ui), a design-system adoption tracker (ds-pulse) and a UI text usage tracker (text-pulse). More on',
        },
    },
};

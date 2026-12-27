import { siteUrl } from '../routing/siteLink';
import type { Cv } from './cv';

export const nl: Cv = {
    languageName: 'Nederlands',
    labels: {
        skipLink: 'Naar de inhoud',
        introduction: 'Introductie',
        sections: 'Secties',
        topics: 'Onderwerpen',
        education: 'Opleiding',
        languages: 'Talen',
        darkMode: 'Donkere modus',
        lightMode: 'Lichte modus',
        downloadCv: 'Cv downloaden (pdf)',
        otherLanguageCv: 'English CV (PDF)',
        contact: 'Contact',
        newTab: 'opent in een nieuw tabblad',
        mainNav: 'Hoofdmenu',
        home: 'Home',
        about: 'Over mij',
        cv: 'Cv',
        backToProjects: 'Terug naar de projecten',
        projectHow: 'Hoe het werkt',
        builtWith: 'Gebouwd met',
        readMore: 'Meer over',
        otherProjects: 'Andere projecten',
        enlarge: 'Vergroten',
        close: 'Sluiten',
        previousScreenshot: 'Vorige',
        nextScreenshot: 'Volgende',
    },
    sections: {
        experience: { nav: 'Werkervaring', title: 'Werkervaring' },
        work: { nav: 'Realisaties', title: 'Realisaties' },
        projects: { nav: 'Projecten', title: 'Projecten' },
        strengths: { nav: 'Sterktes', title: 'Waar ik goed in ben' },
        skills: { nav: 'Vaardigheden', title: 'Vaardigheden' },
        ai: { nav: 'AI', title: 'Hoe ik met AI werk' },
        personal: { nav: 'Persoonlijk', title: 'Persoonlijk' },
    },
    name: 'Lars Vanderheydt',
    role: 'Software Engineer, developerplatform en AI-tooling',
    status: { employer: 'Visma-groep', move: 'ik verhuis naar Vlaanderen' },
    location: 'Oslo, Noorwegen',
    pitch: 'Ik maak grote codebases veiliger om aan te passen: de checks, tooling en AI-workflows waarmee productteams sneller opleveren, met minder verrassingen.',
    intro: 'Acht jaar software bouwen, de laatste vier bij Tripletex, onderdeel van de Visma-groep. Eerst tech lead van het bankteam, in een zwaar bank- en boekhouddomein; nu zorg ik voor de setup en de pipeline waarop elk team bouwt.',
    home: {
        meta: {
            title: 'Lars Vanderheydt, Software Engineer',
            description:
                'Software engineer in Oslo, verhuist naar Vlaanderen. Werkt aan buildpipelines, testtooling, een design system en tools die de git-geschiedenis van een codebase lezen.',
        },
        eyebrow: 'Software engineer',
        headline: 'Ik bouw pipelines en tooling waar een team op kan rekenen, zodat het met een gerust hart live gaat.',
        intro: [
            'Ik werk aan het deel van software dat je pas opmerkt als het misloopt: de checks voor een merge, tests die elke keer hetzelfde antwoord geven, foutmeldingen die je begrijpt. Daarnaast bouw ik ',
            { text: 'een design system', href: '/projects/lsvt-ui/' },
            ' en tools die vragen over een codebase beantwoorden op basis van de eigen geschiedenis. ',
            { text: 'Ik woon in Oslo en verhuis naar Vlaanderen', href: '/about/' },
            '.',
        ],
        dialog: {
            question: 'Software engineer. Wil je het cv?',
            projects: 'Projecten',
            cv: 'Lees mijn cv',
            legend: 'Spoel dit venster terug',
            close: 'Sluiten, terug naar Tokens',
        },
        eras: {
            bevel: { label: 'Reliëf', caption: 'Duw maar hard. Vroeger duwde een knop terug.' },
            gloss: { label: 'Glanzend', caption: 'De knop ziet er nat uit. Dat was de bedoeling.' },
            flat: { label: 'Plat', caption: 'Is dat een knop? Moeilijk te zeggen.' },
            tokens: {
                label: 'Tokens',
                caption: 'Dit venster haalt zijn kleuren uit de pagina. Wissel van thema en het kleurt mee.',
            },
        },
        doDont: {
            title: 'Wel en niet',
            lead: [
                'De opzet komt uit de docspagina’s van ',
                { text: 'mijn componentenbibliotheek', href: 'https://larsvanderheydt.github.io/storybook/' },
                '.',
            ],
            doTitle: 'Wel',
            dos: [
                ['De build laten falen als een regel ertoe doet.'],
                ['Een lintregel in de gedeelde config zetten, dan geldt hij voor elke app.'],
                [
                    { text: 'Tellen waar iets gebruikt wordt', href: '/projects/text-pulse/' },
                    ' voor je het verwijdert.',
                ],
            ],
            dontTitle: 'Niet',
            donts: [
                ['Een waarschuwing toevoegen die niemand leest.'],
                [
                    { text: 'Een component kopiëren', href: '/projects/ds-pulse/' },
                    ' naar je app om één kleur te veranderen.',
                ],
                [
                    'Code van een agent mergen voor iemand ',
                    { text: 'de diff gelezen heeft', href: '/projects/agent-review-pipeline/' },
                    '.',
                ],
            ],
        },
        contact: { copy: 'Kopieer adres', copied: 'Gekopieerd', copyFailed: 'Kopiëren mislukt, selecteer het adres' },
        agents: {
            title: 'Voor agents',
            body: 'Lees je deze site met een taalmodel? In deze twee bestanden staan mijn cv en een korte tekst over elk project, als platte tekst en in het Engels.',
            summaryFile: 'Een korte samenvatting, met links.',
            cvFile: 'Het volledige cv.',
        },
        sidebar: 'Reviewers en checks',
        reviewers: {
            title: 'Reviewers',
            author: {
                name: 'LarsVanderheydt',
                role: 'Auteur',
                href: 'https://github.com/LarsVanderheydt',
                linkLabel: 'LarsVanderheydt op GitHub',
            },
            team: { name: 'recruiting-team', role: 'Eender welk team', state: 'Review gevraagd' },
        },
        checks: {
            title: 'Checks',
            passed: 'Alle checks zijn geslaagd',
            href: 'https://github.com/LarsVanderheydt/larsvanderheydt.github.io/actions',
            reasons: {
                TypeScript: 'Haalt waarden van het verkeerde type eruit voor de code draait.',
                Lint: 'Zegt wat een reviewer anders had moeten zeggen.',
                Format: 'Geen discussies over spaties in de review.',
                'Unit tests': 'Elke functie doet nog altijd wat ze belooft.',
                'Storybook tests': 'Componenten worden getest in een echte browser.',
                Build: 'Geen build, geen deploy.',
            },
        },
    },
    about: {
        meta: {
            title: 'Over mij · Lars Vanderheydt',
            description:
                'Waar ik gewoond heb en waar ik al geweest ben, op een wereldbol, en mijn favoriete bordspellen.',
        },
        lead: 'Ik ben opgegroeid in Oostende, aan zee. Sinds 2022 woon ik in Oslo, en in 2027 verhuis ik terug naar Vlaanderen. Deze pagina gaat over wat ik doe als ik niet werk: nieuwe plekken ontdekken en veel bordspellen spelen.',
        placesTitle: 'Plaatsen',
        placesIntro:
            'Waar ik gewoond heb en waar ik al geweest ben. Kies een plaats of een reis om ze op de kaart te zien.',
        regions: { norway: 'Noorwegen', belgium: 'België', europe: 'Rest van Europa', america: 'Noord-Amerika' },
        names: {
            ostend: 'Oostende',
            oslo: 'Oslo',
            'aix-en-provence': 'Aix-en-Provence',
            amsterdam: 'Amsterdam',
            antwerp: 'Antwerpen',
            belgrade: 'Belgrado',
            bergen: 'Bergen',
            bruges: 'Brugge',
            brussels: 'Brussel',
            copenhagen: 'Kopenhagen',
            crete: 'Kreta',
            dinant: 'Dinant',
            dublin: 'Dublin',
            edinburgh: 'Edinburgh',
            ghent: 'Gent',
            leuven: 'Leuven',
            london: 'Londen',
            miami: 'Miami',
            orland: 'Ørland',
            orlando: 'Orlando',
            paris: 'Parijs',
            prague: 'Praag',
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
            ostend: 'België',
            oslo: 'Noorwegen',
            'aix-en-provence': 'Frankrijk',
            amsterdam: 'Nederland',
            antwerp: 'België',
            belgrade: 'Servië',
            bergen: 'Noorwegen',
            bruges: 'België',
            brussels: 'België',
            copenhagen: 'Denemarken',
            crete: 'Griekenland',
            dinant: 'België',
            dublin: 'Ierland',
            edinburgh: 'Schotland',
            ghent: 'België',
            leuven: 'België',
            london: 'Engeland',
            miami: 'Florida, VS',
            orland: 'Noorwegen',
            orlando: 'Florida, VS',
            paris: 'Frankrijk',
            prague: 'Tsjechië',
            rotterdam: 'Nederland',
            timisoara: 'Roemenië',
            tromso: 'Noorwegen',
            waterloo: 'België',
        },
        livedNotes: { ostend: 'hier ben ik opgegroeid', oslo: 'hier woon ik sinds 2022' },
        favouriteSpot: {
            place: 'oslo',
            name: 'Spilloteket',
            note: 'favoriete plek',
            text: 'Mijn favoriete plek in Oslo. Ik zit er regelmatig met vrienden, om een pint te drinken en ons vast te bijten in nieuwe spellen.',
        },
        trips: {
            west: {
                name: 'Roadtrip door het westen van Noorwegen',
                how: 'Met de auto, tenten mee.',
                and: 'en',
                back: 'terug naar Bergen',
            },
            senja: { name: 'Senja, vanuit Tromsø', hiked: 'Gewandeld op' },
        },
        globe: {
            canvas: 'Wereldbol met een speld op elke plaats in de lijst',
            viewsLabel: 'Toon op de kaart',
            views: {
                europe: 'Europa',
                norway: 'Noorwegen',
                belgium: 'België',
                america: 'Noord-Amerika',
                globe: 'Hele wereldbol',
            },
            pause: 'Pauzeren',
            turn: 'Draaien',
            tripsLabel: 'Reizen in Noorwegen',
            openTrip: { west: 'Open de roadtrip', senja: 'Open de reis naar Senja' },
            tripNames: { west: 'Roadtrip', senja: 'Senja' },
            stop: 'stop',
            of: 'van',
            backIn: 'Terug in',
            endOfTrip: 'einde van de reis',
            previous: 'Vorige',
            next: 'Volgende',
            notExact: 'Niet de exacte route.',
            dragHint: 'Sleep om de wereldbol te draaien.',
            outsideEurope: 'plaatsen liggen buiten Europa.',
        },
        games: {
            title: 'Bordspellen',
            intro: 'Mijn grootste hobby. Dit zijn mijn vijf favorieten, en waarom.',
            why: {
                'dune-uprising': 'Elke kleine beslissing telt. Je moet streng kiezen wat je wilt doen.',
                seti: 'Heel veel halen uit heel weinig geeft zoveel voldoening. Er zijn verschillende manieren om te winnen en je valt elkaar niet rechtstreeks aan, maar iedereen verandert het bord, dus je moet je plan kunnen omgooien.',
                'castles-of-burgundy':
                    'Ontspannend, en je bent er vlot mee weg. Deze editie is ook nog eens prachtig gemaakt.',
                harmonies:
                    'Mijn gezellige spel voor als ik alleen speel. Het is schattig en ontspannend, en elke opstelling is anders.',
                'got-five':
                    'Dit spelen mijn vriendin en ik na een lange dag. Een beetje zoals bingo: veel nadenken hoeft niet.',
            },
            collection: [
                {
                    text: 'Kijk welke ik heb',
                    href: 'https://boardgamegeek.com/collection/user/Lsvt?subtype=boardgame&own=1&ff=1',
                },
                ' op BoardGameGeek.',
            ],
            otherTitle: 'Deze zou ik graag vaker spelen, maar ik heb er nu geen tijd, energie of plaats op tafel voor',
        },
    },
    company: {
        linkText: 'Tripletex',
        back: 'Terug naar het cv',
        title: 'Tripletex',
        lead: 'Een van de grootste online boekhoudpakketten van Noorwegen, gebruikt door 150.000 bedrijven. Onderdeel van de Visma-groep, en waar ik sinds 2022 werk.',
        stats: [
            { value: '150.000', label: 'Noorse bedrijven gebruiken het (2025)' },
            { value: '€140 mln', label: 'omzet in 2025, 19% meer dan het jaar ervoor' },
            { value: '~300', label: 'medewerkers, waarvan 135+ in product en ontwikkeling' },
            { value: '2002', label: 'opgericht; sinds 2016 deel van Visma' },
        ],
        sections: [
            {
                title: 'Wat het doet',
                body: 'Kleine en middelgrote bedrijven en hun boekhouders gebruiken Tripletex voor boekhouding, facturatie, loonverwerking, bank, btw en jaarafsluiting. Het praat rechtstreeks met Noorse banken en met de belastingdienst. Toen Visma het in 2016 kocht, had het zo’n 10.000 klanten; nu zijn het er vijftien keer zoveel.',
                stats: [],
            },
            {
                title: 'Engineering',
                body: 'Een Java-kernapp, met nieuwere delen van het product gebouwd als React-micro-frontends van de productteams. Code gaat meerdere keren per dag naar productie.',
                stats: [
                    { value: '90+', label: 'developers die elk kwartaal code mergen' },
                    { value: '2.000+', label: 'gemergede pull requests per maand in de twee hoofdcodebases' },
                    { value: '29', label: 'micro-frontends in één frontend-monorepo' },
                    { value: '~10', label: 'frontend-productiedeploys per dag' },
                ],
            },
            {
                title: 'Vanuit België bekeken',
                body: 'Visma, het moederbedrijf van Tripletex, is een van de grootste softwaregroepen van Europa, met €2,8 miljard omzet in 2025. In België zit het achter namen als Yuki, Silverfin en Teamleader. Tripletex speelt in Noorwegen een rol zoals Yuki hier: online boekhouden voor kleine bedrijven en wie hun boeken bijhoudt.',
                stats: [],
            },
        ],
        sourcesTitle: 'Bronnen',
        sourcesNote:
            'De bedrijfscijfers komen uit de openbare bronnen hieronder. De engineeringcijfers zijn mijn eigen afgeronde tellingen uit de GitHub van het bedrijf, in november 2026.',
        sources: [
            {
                label: 'Brønnøysundregistrene: jaarrekeningen',
                href: 'https://data.brreg.no/regnskapsregisteret/regnskap/914286018',
            },
            {
                label: 'Brønnøysundregistrene: bedrijfsgegevens',
                href: 'https://data.brreg.no/enhetsregisteret/api/enheter/914286018',
            },
            {
                label: 'Persbericht Visma, 150.000 klanten (november 2025)',
                href: 'https://publish.ne.cision.com/Release/ViewReleaseHtml/82E61C8B666E36B0',
            },
            { label: 'kode24: Tripletex als werkgever', href: 'https://partner.kode24.no/tripletex' },
            {
                label: 'Jaarverslag Visma 2025',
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
            title: 'Tests waar je op kunt rekenen',
            body: 'Ik hou van tests die snel zijn en elke keer hetzelfde antwoord geven. Als er een faalt, kijk ik eerst wat er echt gebeurd is voor ik aan de code kom.',
            how: [
                'Playwright-traces van de main-branch worden gepubliceerd, zodat iedereen de fout kan openen in plaats van te gokken.',
                'Native locators en wachten op toestand in plaats van vaste timeouts.',
                'Externe systemen zijn gemockt, zodat een test niet faalt omdat andermans sandbox plat ligt.',
            ],
            proof: 'De Playwright-suite van de kernapp ging van 6,6 naar 3,6 minuten. Het aantal overgeslagen tests daalde van 36 naar 9: de meeste zijn gerepareerd en draaien weer, enkele zijn in overleg met het eigen team geschrapt.',
        },
        {
            title: 'Eén gedeelde setup in plaats van copy-paste',
            body: 'Als elk team hetzelfde probleem apart oplost, maak ik er één gedeelde setup van. Configuratie, de pipeline en lintregels staan op één plek, en CI controleert ze zodat reviewers dat niet hoeven te doen.',
            how: [
                'Elke app bouwt voort op dezelfde packages voor TypeScript, ESLint, Prettier, Stylelint en Storybook. Een fix gebeurt één keer.',
                'CI begrenst het aantal lintwaarschuwingen, dus dat kan alleen maar dalen.',
                'Ik review elke week de dependency-updates, zodat versies gelijk blijven.',
            ],
            proof: 'Een nieuwe app toevoegen is nu enkel een kwestie van registreren.',
        },
        {
            title: 'Sterk in React, en kritisch',
            body: 'Ik ken React en zijn best practices zeer goed, en dat breng ik mee in een review. Ik zie wanneer een PR of een AI-voorstel ertegen ingaat, en ik stuur bij tot het klopt.',
            how: [
                'In reviews let ik op de gebruikelijke React-fouten: effects die niet nodig zijn, state die afgeleid moet worden, rendering en keys.',
                'Als een AI uitlegt waarom iets faalt, toets ik dat aan de trace en de documentatie, en ik ga ertegenin als het niet klopt.',
                'Ik geef agents een duidelijke briefing met acceptatiecriteria, en code die ik met hen opstel gaat door dezelfde lint-, type- en testchecks als al de rest die ik merge.',
            ],
            proof: 'Ik gebruik AI-agents voor een eerste versie. Ik schrijf de briefing, lees de diff na en beslis wat gemerged wordt; het project Agent review pipeline toont hoe.',
        },
    ],
    work: [
        {
            title: 'Checks die een slechte merge tegenhouden',
            period: '2026',
            summary:
                'Eén gedeelde PR- en productiepipeline voor elke app in de monorepo, met checks die een merge tegenhouden in plaats van enkel te waarschuwen.',
            details: [
                'Verplicht op elke PR: typecheck, ESLint, Stylelint, unit- en browsertests, Storybook-build en de end-to-end-tests van de gewijzigde app; een merge queue draait ze opnieuw vóór main.',
                'Checks draaien alleen voor wat een wijziging raakt: per PR een typecheck op een mediaan van 3 van de 47 packages.',
                'Valt een PR uit de merge queue, dan krijgt de auteur meteen een bericht met de mislukte run.',
                'Elke pagina-app heeft een end-to-end-test die de pagina laadt; een unittest laat de build falen als een nieuwe app er geen heeft.',
                'Productie deployt alleen wat een merge veranderde en meldt dat automatisch aan Slack.',
                'Zeven productieworkflows per app geschrapt; deploymeldingen zeggen nu precies wat er live ging.',
                'Eén PR-label start een testomgeving met de build van die PR.',
            ],
            tags: ['GitHub Actions', 'CI/CD', 'DX'],
            pdf: {
                title: 'Checks die een slechte merge tegenhouden',
                bullets: [
                    'Verplicht op elke PR: typecheck, ESLint, Stylelint, unit- en browsertests, Storybook-build en de end-to-end-tests van de gewijzigde app; een merge queue draait ze opnieuw vóór main',
                    'Checks draaien alleen voor wat een wijziging raakt: per PR een typecheck op een mediaan van 3 van de 47 packages',
                    'Valt een PR uit de merge queue, dan krijgt de auteur meteen een bericht met de mislukte run',
                    'Elke pagina-app heeft een end-to-end-test die de pagina laadt; een unittest laat de build falen als een nieuwe app er geen heeft',
                ],
            },
        },
        {
            title: 'Playwright-suite van de kernapp van 6,6 naar 3,6 minuten',
            period: '2026',
            summary:
                'De Playwright-suite van de kernapp voor boekhouding van traag en onbetrouwbaar naar snel en voorspelbaar gebracht door de tests zelf te repareren.',
            details: [
                'Mediane run op de main-branch van 6,6 naar 3,6 minuten (aug → okt 2026).',
                'Overgeslagen tests van 36 naar 9: de meeste gerepareerd en weer aangezet, enkele geschrapt in overleg met het team dat ze beheert.',
                'Ook de testcode zelf wordt gecontroleerd: TypeScript, Prettier en ESLint draaien bij elke wijziging, en de riskante Playwright-regels (ontbrekende asserties, geforceerde klikken, calls zonder await) staan op error.',
                'Traces van elke run op de main-branch gepubliceerd, zodat iedereen eerst het bewijs bekijkt in plaats van naar een fix te gokken.',
            ],
            tags: ['Playwright', 'Testing', 'CI'],
            pdf: {
                title: 'Browsertests van de kernapp: van 6,6 naar 3,6 minuten per run',
                bullets: [
                    'Playwright-suite van de kernapp voor boekhouding: mediane run op de main-branch van 6,6 naar 3,6 minuten (aug tot okt 2026)',
                    'Overgeslagen tests van 36 naar 9: de meeste gerepareerd en weer aangezet, enkele geschrapt in overleg met het team dat ze beheert',
                    'Ook de testcode zelf wordt gecontroleerd: TypeScript, Prettier en ESLint bij elke wijziging, met de riskante Playwright-regels op error',
                ],
            },
        },
        {
            title: 'Eén frontend-monorepo',
            period: '2025–2026',
            summary:
                'De overstap van elke micro-frontend naar één monorepo voorgesteld, goedgekeurd gekregen en mee opgeleverd in twee kwartalen, binnen een deadline die werd vervroegd.',
            details: [
                'Het probleem voorgelegd aan het CTO-panel: aparte pipelines per team, dubbele configuratie, uiteenlopende versies en dezelfde fix in elke repo. Goedgekeurd.',
                'Bewust klein gehouden: geen big bang, team per team, eerst de snelle winsten.',
                '25 micro-frontends en 14 gedeelde packages gemigreerd met hun git-geschiedenis; negen migraties deed ik zelf, de grootste met meer dan 1.400 bestanden.',
                'Het management vervroegde de deadline met een volledig kwartaal. We haalden hem toch, met elke app verhuisd in twee kwartalen.',
                'Daarvoor: één gedeelde configuratiebibliotheek voor TypeScript, Vite, Vitest, ESLint en Playwright waarop elke micro-frontend voortbouwde, in 10 releases met versienummer.',
                'Daarna: packages voor ESLint, Prettier, TypeScript, Storybook en Stylelint, gebruikt door elke app, met wekelijks gereviewde dependency-updates.',
            ],
            tags: ['Monorepo', 'pnpm', 'Turborepo', 'Tooling'],
            pdf: {
                title: 'Eén frontend-monorepo',
                bullets: [
                    'Zelf voorgesteld en goedgekeurd gekregen; elke micro-frontend verhuisde in twee kwartalen, binnen een deadline die werd vervroegd',
                    'Nu 29 micro-frontends en 15 gedeelde packages op één gedeelde setup en pipeline',
                ],
            },
        },
        {
            title: 'Deterministisch testen van bankkoppelingen',
            period: '2024–2025',
            summary:
                'Elke bank-API waarmee het product praat gemockt, zodat betalingen end-to-end getest kunnen worden op elke machine en in CI.',
            details: [
                'Mocks per bank, betaalprovider, betalingen in vreemde munt en bankreconciliatie, in één Docker-image.',
                'Speciale betalingsreferenties bepalen de uitkomst, geboekt of geweigerd, zodat tests nooit falen door een sandbox.',
                'De end-to-end-suite van de kernapp draait tegen de branch van elke micro-frontend, met de volledige stack in Docker.',
            ],
            tags: ['Mocking', 'Docker', 'E2E'],
        },
        {
            title: 'Lesgeven en aanwerven',
            period: '2024–nu',
            summary:
                'Een tweedaagse frontendcursus mee opgezet en gegeven voor developers van verschillende kantoren, en sollicitatiegesprekken gevoerd voor het platformteam.',
            details: [
                'Tien onderwerpen: TypeScript, CSS, React, i18n, data ophalen, Storybook, Playwright, micro-frontends, toegankelijkheid en gedeelde utilities.',
                'Technische interviews voor het frontend-platformteam, met één aanwerving als resultaat.',
            ],
            tags: ['Enablement', 'Mentoring'],
            pdf: {
                title: 'Lesgeven',
                bullets: [
                    'Een tweedaagse frontendcursus mee opgezet en gegeven voor developers van verschillende kantoren',
                ],
            },
        },
    ],
    projects: {
        intro: 'Vier dingen die ik zelf bouwde en gebruik: een design system, twee trackers die tonen hoe een design system en UI-teksten gebruikt worden in een grote codebase, en de opzet waarmee ik software bouw met AI-agents. Elk ervan vervangt een gok door een antwoord, zodat een opkuis of een wijziging zonder risico kan doorgaan.',
        items: [
            {
                id: 'lsvt-ui',
                name: '@lsvt/ui',
                kind: 'Design system',
                period: '2026',
                home: {
                    lead: 'Zo vind ik dat een bedrijf zijn design system moet bouwen: met een duidelijke mening, maar flexibel. Het team achter het design system heeft het laatste woord, zodat de hele app één geheel blijft.',
                    body: [
                        'Ik wilde testen hoe dat werkt als de code grotendeels met een AI-assistent geschreven wordt. Een assistent kan geen collega vragen wanneer je een component gebruikt, dus elke component krijgt een pagina met regels, en een linter bewaakt de meeste daarvan.',
                    ],
                    link: 'Hoe @lsvt/ui werkt',
                },
                cvLine: 'React-componentenbibliotheek op npm, met een regelpagina voor elke component.',
                what: 'Een React-componentenbibliotheek met een eigen Storybook, tests en een regelpagina voor elke component, gepubliceerd op npm onder de MIT-licentie.',
                how: [
                    {
                        title: 'Eén regelpagina per component',
                        body: 'Elke pagina zegt wanneer je de component gebruikt, wanneer niet, en welk label hij krijgt. De regels zitten in elke release, dus een app leest de regels van de versie die ze installeerde.',
                    },
                    {
                        title: 'Regels die een linter afdwingt',
                        body: 'De meeste regels hebben een ESLint- of Stylelint-check, zodat een overtreding al in de editor opvalt en niet pas in de review.',
                    },
                    {
                        title: 'Stories die zichzelf testen',
                        body: 'Elke toestand is een Storybook-story met een interactietest die in een echte browser draait, zodat een kapotte toestand de build doet falen.',
                    },
                    {
                        title: 'Contrast gemeten, niet geschat',
                        body: 'Elke docspagina toont het contrast van de tekst van de component op zijn achtergrond, in elk thema, berekend uit de thematokens.',
                    },
                ],
                fact: { value: '22', label: 'componenten, elk met stories, tests en een regelpagina' },
                tags: [
                    'React',
                    'TypeScript',
                    'Storybook',
                    'Vitest',
                    'ESLint- en Stylelint-plugins',
                    'CSS custom properties',
                ],
                screenshots: [
                    {
                        src: '/projects/lsvt-ui-overview.png',
                        alt: 'Het overzicht van @lsvt/ui in Storybook: dekkingscijfers en een live weergave van elke component',
                        placeholder: 'Screenshot: het overzicht van @lsvt/ui in Storybook',
                        caption:
                            'Het overzicht in Storybook: elke component met een live weergave, en of de docspagina, regels, stories en tests er zijn.',
                    },
                    {
                        src: '/projects/lsvt-ui-button.png',
                        alt: 'De docspagina van Button in de Storybook van @lsvt/ui: de importregel, het pad naar het regelbestand voor agents en een live voorbeeld',
                        placeholder: 'Screenshot: de docspagina van Button in de Storybook van @lsvt/ui',
                        caption:
                            'De docspagina van Button: de import, het regelbestand voor agents en de component in een echte layout.',
                    },
                ],
                links: [
                    {
                        label: 'Blader door de componenten in Storybook',
                        href: 'https://larsvanderheydt.github.io/storybook/',
                    },
                    { label: 'Bekijk het package op GitHub', href: 'https://github.com/LarsVanderheydt/lsvt-ui' },
                ],
            },
            {
                id: 'ds-pulse',
                name: 'ds-pulse',
                kind: 'Analyse van design systems',
                period: '2026',
                home: {
                    lead: 'Hoe weet het team achter een design system of het goed bezig is?',
                    body: [
                        'ds-pulse leest de git-geschiedenis en telt waar elke component gebruikt wordt, en waar mensen eromheen werken. Omdat het de volledige geschiedenis leest, zie je of een component een tijd gebruikt is en daarna niet meer, of nooit gebruikt is.',
                        'Elk cijfer is een query op opgeslagen data. Geen enkel AI-model berekent of scoort iets, dus dezelfde geschiedenis geeft altijd hetzelfde antwoord.',
                    ],
                    link: 'Hoe ds-pulse werkt',
                },
                cvLine: 'Meet hoe een design system ingang vindt, op basis van de git-geschiedenis.',
                what: 'Meet hoe een design system ingang vindt doorheen de git-geschiedenis van een bedrijf, commit per commit, zodat je ziet waar het gebruik groeit, stilvalt of omzeild wordt.',
                how: [
                    {
                        title: 'Gebouwd uit de git-geschiedenis',
                        body: 'Het overloopt de main branch commit per commit en noteert elk gebruik van een design-system-component: de props, het bestand, de app en de pull request. Hernoemde bestanden houden hun geschiedenis.',
                    },
                    {
                        title: 'Vier signalen',
                        body: 'De adoptiegraad tegenover zelfgemaakte componenten, de achterstand op de laatste release, het gebruik van verouderde onderdelen, en hacksignalen zoals overschreven stijlen en lokale kopieën.',
                    },
                    {
                        title: 'Deterministische cijfers',
                        body: 'Elk cijfer is een query op opgeslagen data. Geen enkel AI-model berekent of scoort iets, dus dezelfde geschiedenis geeft altijd hetzelfde antwoord.',
                    },
                    {
                        title: 'Eén databank, veel ingangen',
                        body: 'Een webconsole, een JSON-API, SQL en een MCP-server lezen dezelfde data, zodat ook een editor of een AI-assistent er vragen aan kan stellen. Een ander bedrijf of design system vraagt één configuratiebestand.',
                    },
                ],
                tags: ['TypeScript', 'Bun', 'Postgres', 'MCP', 'Git'],
                screenshots: [
                    {
                        src: '/projects/ds-pulse-overview.png',
                        alt: 'Het overzicht in ds-pulse, met demodata: een gerangschikte actielijst boven de cijfers over gebruik, hacks en achterstand op versies',
                        placeholder: 'Screenshot: het overzicht in ds-pulse, demodata',
                        caption:
                            'Het overzicht: een gerangschikte lijst van wat te migreren, plus gebruik, hacks en achterstand op versies.',
                    },
                    {
                        src: '/projects/ds-pulse-component.png',
                        alt: 'De pagina van een component in ds-pulse, met demodata',
                        placeholder: 'Screenshot: de pagina van een component in ds-pulse, demodata',
                        caption:
                            'De pagina van een component: wat verouderd is, welke apps het gebruiken en op welke release.',
                    },
                    {
                        src: '/projects/ds-pulse-consumers.png',
                        alt: 'De pagina met afnemers in ds-pulse, met demodata: elke release met haar wijzigingen en de apps die erop zitten',
                        placeholder: 'Screenshot: de pagina met afnemers in ds-pulse, demodata',
                        caption:
                            'Releases en de apps die erop zitten: wat elke release veranderde en wie ze nog niet heeft opgepikt.',
                    },
                ],
                note: 'De code is privé; de screenshots tonen demodata.',
            },
            {
                id: 'text-pulse',
                name: 'text-pulse',
                kind: 'Analyse van UI-teksten',
                period: '2026',
                home: {
                    lead: 'Niemand durft een tekstsleutel te verwijderen: misschien wordt hij pas tijdens het draaien uit stukken samengesteld. Dus stapelt ongebruikte tekst zich op, en ze wordt nog altijd vertaald.',
                    body: [
                        'text-pulse toont waar elke sleutel gebruikt, geïmporteerd of samengesteld wordt, en zegt van elke ongebruikte sleutel of je hem veilig kunt verwijderen of eerst moet nakijken. Het telt ook de plaatsen die geen enkele tool kan lezen, zodat je weet hoe ver je dat oordeel kunt vertrouwen.',
                    ],
                    link: 'Hoe text-pulse werkt',
                },
                cvLine: 'Vindt UI-tekstsleutels die nergens meer gebruikt worden.',
                what: 'De tegenhanger van ds-pulse voor UI-teksten: toont waar elke tekstsleutel gebruikt, geïmporteerd of samengesteld wordt, en welke sleutels nergens meer gebruikt worden.',
                how: [
                    {
                        title: 'Leest code zoals een compiler',
                        body: 'Het parset TypeScript, Java en JSP, en volgt een sleutel die uit stukken wordt samengesteld via zijn types, zodat een sleutel uit een gekende reeks waarden toch als gebruikt telt.',
                    },
                    {
                        title: 'Een oordeel met zijn betrouwbaarheid',
                        body: 'Elke sleutel is gebruikt, samengesteld, opgeslagen in een databankkolom of ongebruikt. Elk project krijgt ook een telling van de plaatsen die geen enkele tool kan lezen, zodat het oordeel ongebruikt zegt hoeveel je erop kunt bouwen.',
                    },
                ],
                tags: ['TypeScript', 'Bun', 'Postgres', 'TypeScript-compiler-API', 'tree-sitter'],
                screenshots: [
                    {
                        src: '/projects/text-pulse-overview.png',
                        alt: 'Het overzicht in text-pulse, met demodata: aantallen sleutels per repository en een tabel met projecten',
                        placeholder: 'Screenshot: het overzicht in text-pulse, demodata',
                        caption:
                            'De sleutels van elke repository, hoeveel er goedgekeurd zijn en hoeveel veilig te verwijderen.',
                    },
                    {
                        src: '/projects/text-pulse-keys.png',
                        alt: 'Het sleutelgebruik in text-pulse, met demodata',
                        placeholder: 'Screenshot: sleutelgebruik in text-pulse, demodata',
                        caption:
                            'De sleutels van één project: 16 ongebruikt, 9 veilig te verwijderen en 7 eerst na te kijken, elk met de reden.',
                    },
                ],
                note: 'De code is privé; de screenshots tonen demodata.',
            },
            {
                id: 'agent-review-pipeline',
                name: 'Agent review pipeline',
                kind: 'AI-ontwikkelworkflow',
                period: '2026',
                home: {
                    lead: 'Hoe ik met AI-codeeragents werk. Code die niemand gecontroleerd heeft, is een risico, geen winst.',
                    body: [
                        'Ik wilde de snelheid, maar ook de controle over mijn werk houden. Daarom start alles met een briefing die ik zelf schrijf, en lees ik de diff na voor er iets gemerged wordt. Als de opzet iets fout doet, pas ik de opzet aan, zodat dezelfde fout niet terugkomt.',
                    ],
                    link: 'Hoe de pipeline werkt',
                },
                cvLine: 'Mijn eigen opzet om software te bouwen met AI-codeeragents.',
                what: 'Mijn eigen opzet om software te bouwen met AI-codeeragents. Ik schrijf de briefing; agents maken een plan, bouwen en proberen de wijziging kapot te maken; er wordt niets gemerged voor de checks slagen en ik het nagelezen heb.',
                how: [
                    {
                        title: 'Een briefing, dan een plan',
                        body: 'Een planningsagent leest de code waar mijn briefing aan raakt en zet ze om in genummerde opdrachten, plus wat buiten scope valt. Het resultaat wordt aan die lijst getoetst, zodat een overgeslagen opdracht niet ongemerkt kan blijven.',
                    },
                    {
                        title: 'Een tweede agent probeert het kapot te maken',
                        body: 'Een aparte agent laat lint, types en tests opnieuw draaien, toetst de wijziging dan aan het plan en zoekt naar fouten. Bij een fout gaat het werk terug om hersteld te worden; na twee rondes stopt het en komt het bij mij terecht.',
                    },
                    {
                        title: 'Een eigen kopie per wijziging',
                        body: 'Agents werken op een aparte branch, in hun eigen kopie van de code, zodat er niets aan mijn werkkopie raakt tot ik het merge.',
                    },
                    {
                        title: 'Niet gokken',
                        body: 'Een controle die in de agenttool zit, belet elke agent, en mijn eigen assistent, om werk terug te geven waarin „zou moeten werken” of „waarschijnlijk” staat. De agent moet de controle uitvoeren, of benoemen wat niet gecontroleerd kan worden en wat de doorslag zou geven.',
                    },
                    {
                        title: 'Het leert uit zijn fouten',
                        body: 'Na elk stuk werk legt een korte nabeschouwing vast wat er misging en wat elke agent leerde. De volgende briefing start vanuit die notities.',
                    },
                ],
                tags: ['Claude Code', 'TypeScript', 'Bun', 'Git', 'Vitest', 'Playwright'],
                flow: {
                    title: 'Van briefing tot merge',
                    steps: [
                        {
                            owner: 'me',
                            ownerLabel: 'Ik',
                            name: 'Briefing',
                            body: 'Ik schrijf wat er moet veranderen, en waarom.',
                        },
                        {
                            owner: 'agent',
                            ownerLabel: 'AI-agent',
                            name: 'Plan',
                            body: 'Leest de code en noteert wat er wel en niet moet gebeuren.',
                        },
                        {
                            owner: 'agent',
                            ownerLabel: 'AI-agent',
                            name: 'Bouwen',
                            body: 'Schrijft de wijziging op een eigen branch.',
                        },
                        {
                            owner: 'agent',
                            ownerLabel: 'AI-agent',
                            name: 'Proberen kapot te maken',
                            body: 'Een tweede agent zoekt enkel naar wat er fout is.',
                        },
                        {
                            owner: 'auto',
                            ownerLabel: 'Automatisch',
                            name: 'Checks',
                            body: 'Lint, types, unit- en end-to-end-tests.',
                        },
                        {
                            owner: 'me',
                            ownerLabel: 'Ik',
                            name: 'Review en merge',
                            body: 'Ik lees de diff na en beslis of het erin gaat.',
                        },
                    ],
                    loop: {
                        from: 3,
                        to: 6,
                        text: 'Alles wat fout zit gaat terug naar Bouwen: een fout die de tweede agent vindt, een falende check, of mijn review.',
                    },
                    caption:
                        'Ik doe de eerste en de laatste stap zelf. Daartussen wordt het werk gecontroleerd door een tweede agent en door dezelfde tests als code die ik met de hand schrijf.',
                },
                note: 'De code is privé.',
            },
        ],
    },
    ai: {
        intro: 'Ik gebruik Claude Code elke dag om ideeën sneller te verkennen en repetitief werk over te nemen, zodat mijn tijd naar de beslissingen gaat. Ik review elke wijziging en sta in voor het resultaat.',
        practices: [
            {
                title: 'Eerst deterministische data',
                body: 'De AI werkt via tools die ik bouw en die hem echte data geven, zoals testtraces en het gebruik van het design system, geen gokwerk.',
            },
            {
                title: 'Geen AI op alles',
                body: 'Waar een script of een query het antwoord geeft, draait dat. Het doel is tooling die kostenefficiënt blijft en lang meegaat.',
            },
        ],
    },
    roles: [
        {
            company: 'Tripletex',
            location: 'Oslo, Noorwegen',
            title: 'Platform Engineer',
            period: '2026–nu',
            summary:
                'Het platformteam is eigenaar van de gedeelde setup en de PR- en productiepipeline waarop elk productteam bouwt, over 29 micro-frontends. Ik trek de lat hoger, hou de pipeline veilig en betrouwbaar, en bouw de tooling waarmee teams van legacycode af raken en met vertrouwen opleveren. Ik bouw elke dag met AI-agents, en ik review elke wijziging en sta in voor wat gemerged wordt.',
            details: [
                'De engineeringstandaard over de teams heen hoger leggen: één gedeelde setup voor TypeScript, linting, testen en builds',
                'De PR- en productiepipeline veilig en betrouwbaar houden, zodat elk team met vertrouwen kan mergen en deployen',
                'Tooling bouwen waarmee teams van legacycode af raken',
                'Dependency- en security-updates voor npm-packages en CI-actions opvolgen',
                'Productteams ondersteunen met het design system van het bedrijf',
            ],
        },
        {
            company: 'Tripletex',
            location: 'Oslo, Noorwegen',
            title: 'Tech Lead, Bank',
            period: '2023–2026',
            summary:
                'Tech lead van het bankteam, dat de bankintegraties beheert: open banking (PSD2) via ZTL en het bestandsgebaseerde Autopay. Complexe banksystemen in een zwaar domein, van opzet en onboarding tot toestemmingen, betalingen en reconciliatie met de boekhouding. Ik hielp de roadmap mee vormgeven, zodat opruimwerk en innovatie naast nieuwe productfeatures gepland werden, en hielp het team die features bouwen.',
            details: [
                'De roadmap mee bepalen met product: opruimwerk, innovatie en nieuwe features naast elkaar gepland',
                'Features afbakenen met de productmanager en de teamlead, met de bouwtijd afgewogen tegen de waarde voor de klant',
                'Nieuwe bankfeatures mee bouwen met het team, end-to-end in React en Java',
                'De overstap van legacy JSP naar React en Java leiden, gebouwd voor onderhoud op lange termijn',
                'AI in het team introduceren, met duidelijke afspraken',
            ],
        },
        {
            company: 'Tripletex',
            location: 'Oslo, Noorwegen',
            title: 'Developer, Bank',
            period: '2022–2023',
            summary:
                'Nieuwe bankfeatures gebouwd in React en Java voor het bankteam, en het bank- en boekhouddomein erachter leren kennen: hoe betalingen, toestemmingen en reconciliatie werken tussen een bank en de boekhouding.',
            details: [],
        },
        {
            company: 'Bouwsoft',
            location: 'Meetkerke, België',
            title: 'Web App Developer',
            period: '2019–2022',
            summary:
                'Webteam van drie ontwikkelaars voor de boekhoudsoftware van het bedrijf: features van de on-premise-app naar web en mobiel gebracht, in Ionic Angular en TypeScript.',
            details: [],
        },
        {
            company: 'D’M&S',
            location: 'Brugge, België',
            title: 'Front-End Developer',
            period: '2018–2019',
            summary: 'Drupal 8-theming voor websites van klanten.',
            details: [],
        },
    ],
    skills: [
        {
            group: 'Kern',
            pdfLine: 'TypeScript (strict, één gedeelde configuratie) · React · HTML & CSS · Toegankelijkheid',
            items: [
                {
                    name: 'TypeScript',
                    detail: 'Strict mode in elke app, vanuit één gedeelde configuratie.',
                },
                {
                    name: 'React',
                    detail: 'Een zeer goed begrip van React en zijn best practices, waarop ik in elke review terugval.',
                },
                { name: 'Angular (vroeger)', detail: 'Ionic Angular en TypeScript bij Bouwsoft, voor web en mobiel.' },
                {
                    name: 'HTML & CSS',
                    detail: 'Semantische markup, design tokens en gedeelde Stylelint-regels.',
                },
                { name: 'Toegankelijkheid', detail: 'Gegeven in de frontendcursus, en ik let erop in reviews.' },
            ],
        },
        {
            group: 'Platform & kwaliteit',
            pdfLine: 'GitHub Actions · pnpm & Turborepo · Playwright · Storybook · Vite & Vitest',
            items: [
                {
                    name: 'GitHub Actions',
                    detail: 'De gedeelde PR- en productiepipeline gebouwd voor 29 micro-frontends. Die rolt alleen uit wat veranderde.',
                },
                {
                    name: 'pnpm & Turborepo',
                    detail: 'Mee de monorepo opgezet, nu 29 micro-frontends en 15 gedeelde packages.',
                },
                { name: 'Playwright', detail: 'Debuggen vanuit de trace, native locators, wachten op toestand.' },
                { name: 'Storybook', detail: 'Componentdocumentatie en interactietests, gebouwd bij elke PR.' },
                {
                    name: 'Vite & Vitest',
                    detail: 'Eén gedeelde build- en testconfiguratie, met unit- en browsertests in CI.',
                },
            ],
        },
        {
            group: 'AI-ondersteunde engineering',
            pdfLine:
                'Claude Code elke dag, met mijn eigen agents, skills en hooks; ik review elke wijziging en sta in voor het resultaat',
            items: [
                { name: 'Claude Code', detail: 'Elke dag, met mijn eigen agents, skills en hooks.' },
                {
                    name: 'Agents & skills',
                    detail: 'Elke agent heeft zijn eigen rol, een briefing en acceptatiecriteria.',
                },
                { name: 'Hooks', detail: 'Checks die lopen terwijl een agent werkt.' },
                {
                    name: 'MCP',
                    detail: 'Tools die ik bouw en die de AI deterministische data geven, in plaats van gokwerk.',
                },
            ],
        },
        {
            group: 'Ook',
            pdfLine: 'Java & Spring Boot · Docker · Angular (Ionic)',
            items: [
                {
                    name: 'Java & Spring Boot',
                    detail: 'Bankfeatures end-to-end gebouwd, van React tot Java; mijn diepste kennis ligt in TypeScript en React.',
                },
                { name: 'Docker', detail: 'Full-stack end-to-end-runs en gemockte bankintegraties.' },
            ],
        },
    ],
    education: [
        {
            school: 'Howest',
            degree: 'Professionele bachelor Digital Design & Development (Devine)',
            period: '2015–2018',
        },
        {
            degree: 'Secundair onderwijs Elektriciteit, met een specialisatiejaar groene energie (windturbines)',
            period: '2015',
        },
    ],
    languages: ['Nederlands (moedertaal)', 'Engels (vloeiend)', 'Noors (goede kennis)'],
    personal: [
        { label: 'Thuis', value: 'Opgegroeid in Oostende. Woont sinds 2022 in Oslo.' },
        { label: 'Sport', value: 'CrossFit sinds 2024, om actief te blijven.' },
        {
            label: 'Bordspellen',
            value: 'Mijn collectie op BoardGameGeek',
            href: 'https://boardgamegeek.com/collection/user/Lsvt?subtype=boardgame&own=1&ff=1',
        },
    ],
    pdf: {
        headings: {
            profile: 'Profiel',
            experience: 'Werkervaring',
            work: 'Geselecteerd werk',
            skills: 'Vaardigheden',
            education: 'Opleiding',
        },
        lineLabels: { contact: 'Contact', languages: 'Talen', coreSkills: 'Kernvaardigheden' },
        status: 'Visma-groep (Tripletex, Oslo) · verhuist naar Vlaanderen',
        profile:
            'Software engineer met acht jaar ervaring. Bij Tripletex leg ik de lat hoger voor de gedeelde setup waarop elk productteam bouwt, en hou ik de pipeline die hun werk controleert veilig en betrouwbaar, zodat teams met vertrouwen opleveren. Ik werk elke dag met AI-agents, via mijn eigen reviewpipeline, en sta in voor elke wijziging die gemerged wordt. Daarvoor was ik tech lead van het bankteam: complexe bankintegraties in een zwaar domein, met opruimwerk en innovatie gepland naast nieuwe features, gebouwd in React en Java. TypeScript eerst: vandaag React, vroeger Angular.',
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
            group: 'onderdeel van de Visma-groep',
            note: 'Online boekhouding voor meer dan 150.000 bedrijven: een Java-kernapp, met 29 React-micro-frontends in een aparte frontend-monorepo.',
        },
        siteUrl,
        projects: {
            label: 'Projecten',
            line: 'Een design system (@lsvt/ui), een tracker voor de adoptie van een design system (ds-pulse) en een tracker voor het gebruik van UI-teksten (text-pulse). Meer op',
        },
    },
};

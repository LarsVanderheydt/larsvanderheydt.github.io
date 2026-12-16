import type { Cv } from './cv';

export const nl: Cv = {
    languageName: 'Nederlands',
    labels: {
        skipLink: 'Naar de inhoud',
        introduction: 'Introductie',
        sections: 'Secties',
        focusAreas: 'Focusgebieden',
        topics: 'Onderwerpen',
        education: 'Opleiding',
        languages: 'Talen',
        darkMode: 'Donkere modus',
        lightMode: 'Lichte modus',
        downloadCv: 'Cv downloaden (pdf, Engels)',
    },
    sections: {
        strengths: { nav: 'Sterktes', title: 'Waar ik goed in ben' },
        work: { nav: 'Realisaties', title: 'Realisaties' },
        experience: { nav: 'Werkervaring', title: 'Werkervaring' },
        ai: { nav: 'AI', title: 'Hoe ik met AI werk' },
        skills: { nav: 'Vaardigheden', title: 'Vaardigheden' },
        personal: { nav: 'Persoonlijk', title: 'Persoonlijk' },
    },
    name: 'Lars Vanderheydt',
    role: 'Platform Engineer',
    location: 'Oslo, Noorwegen',
    pitch: 'Ik maak grote frontend-codebases veiliger en prettiger om in te werken, zodat productteams sneller opleveren, met minder verrassingen.',
    intro: 'Acht jaar bouwen voor het web, de laatste vier bij Tripletex. Het grootste deel daarvan bouwde ik productfeatures in het bankteam, eerst als developer en vanaf 2023 als tech lead. Nu ben ik Platform Engineer en zorg ik voor de frontend-setup waarop elk team bouwt: gedeelde configuratie, pipelines en tests.',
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
    focus: [
        {
            title: 'Een pipeline waarop je kunt rekenen',
            body: 'Verplichte checks op elke PR, een merge queue vóór main en tests die elke keer hetzelfde antwoord geven.',
        },
        {
            title: 'Frontend-platform',
            body: 'Monorepo’s en gedeelde configuratie waarop elk team bouwt.',
        },
        {
            title: 'AI met zorgvuldigheid',
            body: 'AI die werkt via mijn eigen tools en echte data, met mij in controle over het resultaat.',
        },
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
            proof: 'De end-to-end-suite van de kernapp ging van 6,6 naar 3,6 minuten. Het aantal overgeslagen tests daalde van 36 naar 9: de meeste zijn gerepareerd en draaien weer, enkele zijn in overleg met het eigen team geschrapt.',
        },
        {
            title: 'Eén gedeelde setup in plaats van copy-paste',
            body: 'Als elk team hetzelfde probleem apart oplost, maak ik er één gedeelde setup van. Configuratie, de pipeline en lintregels staan op één plek, en CI controleert ze zodat reviewers dat niet hoeven te doen.',
            how: [
                'Elke app bouwt voort op dezelfde packages voor TypeScript, ESLint, Prettier, Stylelint en Storybook. Een fix gebeurt één keer.',
                'CI begrenst het aantal lintwaarschuwingen, dus dat kan alleen maar dalen.',
                'Ik review elke week de dependency-updates, zodat versies gelijk blijven.',
            ],
            proof: 'Een nieuwe app toevoegen is nu gewoon hem registreren. Van de eerste 81 dependency-updates in de monorepo heb ik er 71 gereviewd en gemerged.',
        },
        {
            title: 'Sterk in React, en kritisch',
            body: 'Ik ken React en zijn best practices zeer goed, en dat breng ik mee in een review. Ik zie wanneer een PR of een AI-voorstel ertegen ingaat, en ik stuur bij tot het klopt.',
            how: [
                'In reviews let ik op de gebruikelijke React-fouten: effects die niet nodig zijn, state die afgeleid moet worden, rendering en keys.',
                'Als een AI uitlegt waarom iets faalt, toets ik dat aan de trace en de documentatie, en ik ga ertegenin als het niet klopt.',
                'Ik geef agents een duidelijke briefing met acceptatiecriteria, en code die ik met hen opstel, gaat door dezelfde lint-, type- en testchecks als al de rest die ik merge.',
            ],
            proof: 'Ik gebruik agents voor een eerste versie en review elke wijziging zelf. Zo mergede ik in de eerste drie weken van oktober 2026 60 end-to-end-PR’s, tegenover 19 in heel augustus.',
        },
        {
            title: 'Bouwen wat teams echt gebruiken',
            body: 'Productteams zijn de mensen voor wie ik bouw. Ik vertrek van wat hen vertraagt, onderbouw het voorstel met data, en noem het pas af als ze het gebruiken.',
            how: [
                'Ik stelde de monorepo voor door te tonen wat de oude setup ons kostte: dubbele configuratie, uiteenlopende versies en dezelfde fix in elke repo. Daarna verhuisden we team per team.',
                'Ik volg welke delen van het design system van het bedrijf waar gebruikt worden, ook oude versies en verouderde componenten, om te beslissen wat eerst moet.',
                'Ik leer het ook aan, bijvoorbeeld in een tweedaagse frontendcursus voor developers van verschillende kantoren.',
            ],
            proof: 'In twee kwartalen verhuisde elke micro-frontend naar één monorepo en de gedeelde configuratie, ook al werd de deadline een kwartaal vervroegd.',
        },
    ],
    work: [
        {
            title: 'Een pipeline waar teams op kunnen rekenen',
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
        },
        {
            title: 'End-to-end-suite van 6,6 naar 3,6 minuten',
            period: '2026',
            summary:
                'De Playwright-suite van de kernapp voor boekhouding van traag en onbetrouwbaar naar snel en voorspelbaar gebracht, door tests te repareren in plaats van ze uit te zetten.',
            details: [
                'Mediane run op de main-branch van 6,6 naar 3,6 minuten (aug → okt 2026).',
                'Overgeslagen tests van 36 naar 9: de meeste gerepareerd en weer aangezet, enkele geschrapt in overleg met het team dat ze beheert.',
                'Ook de testcode zelf wordt gecontroleerd: TypeScript, Prettier en ESLint draaien bij elke wijziging, en de riskante Playwright-regels (ontbrekende asserties, geforceerde klikken, calls zonder await) staan op error.',
                'Traces van elke run op de main-branch gepubliceerd, zodat iedereen eerst het bewijs bekijkt in plaats van naar een fix te gokken.',
            ],
            tags: ['Playwright', 'Testing', 'CI'],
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
        },
        {
            title: 'Productfeatures voor het bankteam',
            period: '2022–2026',
            summary:
                'Bankfeatures voor gebruikers end-to-end gebouwd in React en Java, eerst als developer en daarna als tech lead van het team.',
            details: [
                'Bankreconciliatie (banktransacties koppelen aan de boekhouding) herbouwd op het design system van het bedrijf.',
                'Features toegevoegd aan de open-banking-integratie (PSD2), en Autopay onderhouden en verder ontwikkeld, de bestandsgebaseerde integratie die Noorse banken gebruiken voor betalingen en afschriften.',
                'Legacy JSP-pagina’s vervangen door React en Java, gebouwd voor onderhoud op lange termijn.',
                'De bank-micro-frontend waarin de nieuwe bankfeatures gebouwd worden, van nul opgezet.',
                'Inspanning en impact zichtbaar gemaakt, zodat product kon beslissen over technische prioriteiten.',
            ],
            tags: ['React', 'Java', 'Product', 'Design system'],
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
        },
    ],
    ai: {
        intro: 'Ik gebruik Claude Code elke dag om ideeën sneller te verkennen en repetitief werk over te nemen, zodat mijn tijd naar de beslissingen gaat.',
        practices: [
            {
                title: 'Eerst deterministische data',
                body: 'De AI werkt via tools die ik bouw en die hem echte data geven, zoals testtraces en het gebruik van het design system. Wat hij voorstelt, steunt op die cijfers en wordt eraan getoetst, nooit blind vertrouwd.',
            },
            {
                title: 'Geen AI op alles',
                body: 'Waar een script of een query het antwoord geeft, draait dat. Het doel is tooling die kostenefficiënt blijft, lang meegaat en meegroeit zonder er meer middelen tegenaan te gooien.',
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
                'Tripletex (Visma-groep) is een Noors cloudboekhoudplatform met meer dan 150.000 klanten: een Java-kernapp, met nieuwere delen van het product gebouwd als React-micro-frontends van de productteams. Een platformteam met gedeeld eigenaarschap over de basis van de frontend: de frontend van de kernapp en een monorepo die intussen gegroeid is tot 29 micro-frontends en 15 gedeelde packages.',
            details: [
                'Verplichte checks en een merge queue op elke PR: typecheck, lint, unit-, browser- en end-to-end-tests',
                'End-to-end-suite van de kernapp van 6,6 naar 3,6 minuten; overgeslagen tests van 36 naar 9',
                'Dependency- en security-updates; elke externe CI-action vastgepind op een commit',
                'Productteams ondersteund met het design system van het bedrijf',
            ],
        },
        {
            company: 'Tripletex',
            location: 'Oslo, Noorwegen',
            title: 'Tech Lead, Bank',
            period: '2023–2026',
            summary:
                'Tech lead van het bankteam, met productfeatures die we end-to-end opleverden in React en Java. Leidde de overstap van legacy JSP naar React en Java, gebouwd voor onderhoud op lange termijn.',
            details: [
                'Features toegevoegd aan de open-banking-integratie (PSD2)',
                'Autopay onderhouden en uitgebreid: de bestandsgebaseerde integratie die Noorse banken gebruiken voor betalingen en afschriften',
                'Bankreconciliatie herbouwd op het design system van het bedrijf',
                'Bank-micro-frontend van nul opgezet, van build tot foutafhandeling',
                'Inspanning en impact zichtbaar gemaakt, zodat product technische prioriteiten kon bepalen',
                'AI in het team geïntroduceerd, met duidelijke afspraken',
            ],
        },
        {
            company: 'Tripletex',
            location: 'Oslo, Noorwegen',
            title: 'Developer, Bank',
            period: '2022–2023',
            summary:
                'Productfeatures voor het bankteam in React en Java, legacy JSP vervangen door onderhoudbare, geteste code.',
            details: [],
        },
        {
            company: 'Bouwsoft',
            location: 'Meetkerke, België',
            title: 'Web App Developer',
            period: '2019–2022',
            summary: 'Productfeatures en onderhoud in een Ionic Angular-app.',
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
            items: [
                {
                    name: 'TypeScript',
                    detail: 'Strict mode in elke app, vanuit één gedeelde configuratie.',
                },
                {
                    name: 'React',
                    detail: 'Een zeer goed begrip van React en zijn best practices, waarop ik in elke review terugval.',
                },
                {
                    name: 'HTML & CSS',
                    detail: 'Semantische markup, design tokens en gedeelde Stylelint-regels.',
                },
                { name: 'Toegankelijkheid', detail: 'Gegeven in de frontendcursus, en ik let erop in reviews.' },
            ],
        },
        {
            group: 'Platform & kwaliteit',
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
            items: [
                {
                    name: 'Java & Spring Boot',
                    detail: 'Voeg zonder problemen features toe aan een bestaande backend; mijn diepgang en kennis van best practices liggen in frontend.',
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
};

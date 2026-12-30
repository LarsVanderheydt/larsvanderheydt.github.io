import type { Cv, Role } from '../src/content/cv';
import type { Lang } from '../src/i18n/lang';

export type FontWeight = 400 | 500 | 600 | 700;

// One URL per static Inter weight; render.js passes data URLs because setContent pages cannot load file:// fonts.
export type PdfFonts = Record<FontWeight, string>;

type Employer = { company: string; location: string; roles: Role[] };

const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export const escapeHtml = (value: string): string => value.replace(/[&<>"']/g, (c) => entities[c] ?? c);

// The URL as a reader types it: no scheme, no www, no trailing slash.
const shortUrl = (href: string): string => href.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');

// Consecutive roles at one company share its heading.
const byEmployer = (roles: Role[]): Employer[] =>
    roles.reduce<Employer[]>((employers, role) => {
        const last = employers.at(-1);
        return last?.company === role.company
            ? [...employers.slice(0, -1), { ...last, roles: [...last.roles, role] }]
            : [...employers, { company: role.company, location: role.location, roles: [role] }];
    }, []);

const bullets = (items: string[]): string =>
    items.length === 0 ? '' : `<ul class="b">${items.map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul>`;

const link = (href: string, text: string): string => `<a href="${escapeHtml(href)}">${escapeHtml(text)}</a>`;

const job = (role: Role): string => `
    <div class="job">
        <p class="job-head">${escapeHtml(role.title)} <span>${escapeHtml(role.period)}</span></p>
        <p>${escapeHtml([role.summary, role.pdfSummaryEnd].filter(Boolean).join(' '))}</p>
        ${bullets(role.details)}
    </div>`;

const employer = (cv: Cv, e: Employer): string => {
    const current = e.company === cv.pdf.employer.company;
    const place = current ? `${e.location} · ${cv.pdf.employer.group}` : e.location;
    return `
    <section class="employer">
        <h3 class="company">${escapeHtml(e.company)} <span>· ${escapeHtml(place)}</span></h3>
        ${current ? `<p class="muted">${escapeHtml(cv.pdf.employer.note)}</p>` : ''}
        ${e.roles.map(job).join('')}
    </section>`;
};

const fontFaces = (fonts: PdfFonts): string =>
    ([400, 500, 600, 700] as const)
        .map(
            (weight) =>
                `@font-face { font-family: 'Inter'; font-weight: ${weight}; src: url('${fonts[weight]}') format('woff2'); }`,
        )
        .join('\n');

const styles = `
    @page { size: A4; margin: 15mm 16mm 14mm; }
    :root { --ink: #12161f; --muted: #545b68; --rule: #dde1e8; --accent: #2f45b5; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    ul { list-style: none; }
    a { color: inherit; text-decoration: none; }
    body { color: var(--ink); font: 400 9.3pt/1.5 'Inter', system-ui, sans-serif; }
    header { padding-bottom: 4mm; border-bottom: 0.6pt solid var(--ink); }
    h1 { font: 700 22pt/1 'Inter', system-ui, sans-serif; letter-spacing: -0.035em; }
    .role { margin-top: 2mm; font-size: 11pt; font-weight: 500; }
    .status { margin-top: 1mm; font-size: 9.6pt; }
    .lines { margin-top: 2.5mm; display: grid; grid-template-columns: max-content 1fr; gap: 0.6mm 4mm; }
    .lines p { display: contents; }
    .k { color: var(--muted); }
    h2 {
        margin: 5.5mm 0 2mm;
        font: 600 8pt/1 'Inter', sans-serif;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--accent);
    }
    h2, .company, .job-head { break-after: avoid; }
    .company { margin-top: 1mm; font-size: 10.5pt; font-weight: 600; }
    .employer + .employer .company { margin-top: 4mm; }
    .company + .job { margin-top: 1mm; }
    .company span, .muted { color: var(--muted); font-weight: 400; }
    .job { break-inside: avoid; margin-top: 2.8mm; }
    .job-head { display: flex; justify-content: space-between; gap: 4mm; font-weight: 600; }
    .job-head span { font-weight: 400; color: var(--muted); white-space: nowrap; }
    .job p { margin-top: 0.6mm; }
    ul.b { margin-top: 1mm; display: grid; gap: 0.5mm; }
    ul.b li { position: relative; padding-left: 3.5mm; }
    ul.b li::before { content: '–'; position: absolute; left: 0; color: var(--muted); }
    .work { break-inside: avoid; margin-top: 2.2mm; }
    .work strong { font-weight: 600; }
    dl.rows { display: grid; grid-template-columns: 34mm 1fr; gap: 1.6mm 4mm; }
    dl.rows dt { font-weight: 600; }
`;

/** The printable CV for {@link Cv} in one language: pdf/render.js turns it into a PDF. */
export const renderCvHtml = (cv: Cv, lang: Lang, fonts: PdfFonts): string => {
    const { pdf } = cv;
    const contact = [
        link(`mailto:${cv.email}`, cv.email),
        ...cv.links.map((l) => link(l.href, shortUrl(l.href))),
        link(pdf.siteUrl, shortUrl(pdf.siteUrl)),
    ].join(' · ');
    const work = cv.work.flatMap((w) =>
        w.pdf
            ? [
                  `<div class="work">
                    <p><strong>${escapeHtml(w.pdf.title)}</strong> <span class="muted">· ${escapeHtml(w.pdf.period ?? w.period)}</span></p>
                    ${bullets(w.pdf.bullets)}
                </div>`,
              ]
            : [],
    );
    const projectsUrl = `${pdf.siteUrl}#projects`;
    const skills = [
        ...cv.skills.map((s) => `<dt>${escapeHtml(s.group)}</dt><dd>${escapeHtml(s.pdfLine)}</dd>`),
        `<dt>${escapeHtml(pdf.projects.label)}</dt><dd>${escapeHtml(pdf.projects.line)} ${link(projectsUrl, shortUrl(projectsUrl))}</dd>`,
    ];
    const education = cv.education.map(
        (e) => `<dt>${escapeHtml(e.period)}</dt><dd>${escapeHtml(`${e.degree}, ${e.school}`)}</dd>`,
    );

    return `<!doctype html>
<html lang="${lang}">
<head>
    <meta charset="UTF-8" />
    <title>${escapeHtml(`${cv.name}, CV`)}</title>
    <meta name="author" content="${escapeHtml(cv.name)}" />
    <style>${fontFaces(fonts)}${styles}</style>
</head>
<body>
<main>
    <header>
        <h1>${escapeHtml(cv.name)}</h1>
        <p class="role">${escapeHtml(cv.role)}</p>
        <p class="status">${escapeHtml(pdf.status)}</p>
        <div class="lines">
            <p><span class="k">${escapeHtml(pdf.lineLabels.contact)}</span><span>${contact}</span></p>
            <p><span class="k">${escapeHtml(pdf.lineLabels.languages)}</span><span>${escapeHtml(cv.languages.join(' · '))}</span></p>
            <p><span class="k">${escapeHtml(pdf.lineLabels.coreSkills)}</span><span>${escapeHtml(pdf.coreSkills.join(' · '))}</span></p>
        </div>
    </header>

    <h2>${escapeHtml(pdf.headings.profile)}</h2>
    <p>${escapeHtml(pdf.profile)}</p>

    <h2>${escapeHtml(pdf.headings.experience)}</h2>
    ${byEmployer(cv.roles)
        .map((e) => employer(cv, e))
        .join('')}

    <h2>${escapeHtml(pdf.headings.work)}</h2>
    ${work.join('')}

    <h2>${escapeHtml(pdf.headings.skills)}</h2>
    <dl class="rows">${skills.join('')}</dl>

    <h2>${escapeHtml(pdf.headings.education)}</h2>
    <dl class="rows">${education.join('')}</dl>
</main>
</body>
</html>
`;
};

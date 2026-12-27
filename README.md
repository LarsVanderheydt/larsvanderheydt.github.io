# larsvanderheydt.github.io

Personal website and CV. React + TypeScript + Vite, deployed to GitHub Pages from `main`.

## Commands

```bash
pnpm install
pnpm dev              # http://localhost:5173
pnpm check            # typescript, lint, format, unit + Storybook tests — what CI runs
pnpm format           # fix formatting
pnpm storybook        # component workbench on :6006
pnpm pdf              # render pdf/template.ts from src/content to the EN and NL PDFs in public/ (committed, not built in CI)
```

## Pages

| Path                     | Shows                                                      |
| ------------------------ | ---------------------------------------------------------- |
| `/`                      | Home: the dialog, projects, do and don’t, contact          |
| `/about/`                | Where I have lived and been, and board games               |
| `/cv/`                   | The CV; old links such as `/#skills` forward to it         |
| `/tripletex/`            | The company page                                           |
| `/projects/<id>/`        | One page per project                                       |
| `/llms.txt` and `/cv.md` | Plain text in English, written from `src/content` at build |

Every page has its own `index.html`, listed in `vite.config.ts`, with a hand-written title, description and address. `src/content/pageMeta.test.ts` compares them with the content. `/storybook/` belongs to another repository; never add a page there. The PDFs link to `/#projects`, so the home page keeps that id.

## Adding an entry

All copy lives in one file per language, [`src/content/en.ts`](src/content/en.ts) and [`src/content/nl.ts`](src/content/nl.ts), both typed by `Cv` in [`src/content/cv.ts`](src/content/cv.ts). Add every entry to both: `src/content/cv.test.ts` fails when the two drift apart.

- New piece of work: add an object to `work` (`title`, `period`, `summary`, `details`, `tags`). Order is display order.
- The PDF prints a work entry only when it has `pdf: { title, bullets }`. Copy only the PDF uses (profile, core skills, headings) lives under `pdf`. Run `pnpm pdf` after a content change and commit both PDFs.
- Coordinates, trips and the values still to fill in (a trip’s `year` and `mountain`, a place’s `photo`) live once, in [`src/content/places.ts`](src/content/places.ts), and the board games in [`src/content/games.ts`](src/content/games.ts); their names and texts are under `about`.
- The home and About copy lives under `home` and `about`; a project's text on the home page is its `home`, and its one line on the CV its `cvLine`. Copy with links in it is a list of strings and `{ text, href }`.
- The Checks list on the home page names the steps of the `ci` job in `.github/workflows/deploy.yml`. After adding or renaming a step, update `src/content/checks.ts` and the reasons under `home.checks`; `checks.test.ts` fails until they match.
- New role: add to the top of `roles`. Leave `details` empty for a role that should not expand.
- Periods are `YYYY`, `YYYY–YYYY` or `YYYY–now` (`YYYY–nu` in Dutch); `src/content/cv.test.ts` enforces this and unique titles.

The site is public: no colleague names, internal links or customer data.

## Structure

```
src/
  content/   cv.ts (types), en.ts and nl.ts: every word on the page; places.ts and games.ts; plainText.ts for the two text files
  routing/   which page an address shows, old links, where a page opens, and which links open a new tab (SiteLink)
  i18n/      language resolution (pure, tested), the useLang hook and the CvContext the sections read
  theme/     light/dark resolution (pure, tested) and the useTheme hook
  shaders/   WebGL/WebGPU effects, lazy-loaded; telemetry off, still under reduced motion
  styles/    tokens (per theme) and base styles
  ui/<Name>/ one component per folder: .tsx, .css, .stories.tsx (play function = test)
```

Theme follows the system setting until the visitor uses the toggle; the choice is kept in `localStorage`. Language works the same way: a `?lang=en` or `?lang=nl` link wins (without overwriting the visitor's saved choice), then the saved choice, English otherwise. The toggle updates `?lang=` in the address bar, so it can be copied and shared.

# NanaSchool

NanaSchool is a small website for a family homeschool: music, a tinker lab,
and careful study on paper. The words on the site are sample copy. It does
not collect names, photos, or contact details, and it does not send the
contact form anywhere.

Live site: https://nanaschool.github.io/

## Stack

- React and TypeScript
- Vite (`base: '/'`, because this is an organization site at the domain root)
- React Router, with real paths
- Tailwind CSS v4 and shadcn/ui
- Inter and Fraunces, self-hosted with `@fontsource-variable` packages

There is no backend, no analytics, and no paid service.

## Local development

```bash
npm install
npm run dev
```

Other commands:

```bash
npm run lint
npm test
npm run build
npm run check:links
npm run preview
```

`npm test` renders every route once. `npm run check:links` fails if a
source link points at an unknown path, and, after a build, if that path
is missing its HTML file. GitHub Actions runs lint, tests, the build,
and the link check before it deploys.

`npm run build` typechecks, builds `dist/`, writes `dist/<route>/index.html`
for every known path (so those URLs return 200), and writes `dist/404.html`
for unknown paths. The 404 file is still the app, so an unknown address
opens the not-found page.

## Deploy

Pushing to `main` runs `.github/workflows/pages.yml`. The workflow uses
Node 20, runs `npm ci` and `npm run build`, uploads `dist/` with
`actions/upload-pages-artifact`, and publishes it with
`actions/deploy-pages`. Pages is configured to deploy from GitHub Actions.

## Edit the site

Sample copy lives in `src/content/`:

| File | What it feeds |
| --- | --- |
| `site.ts` | Name, promise, page titles, and descriptions |
| `nav.ts` | Header and footer links |
| `about.ts` | Philosophy, approach, and values |
| `programs.ts` | Program cards and detail sections |
| `week.ts` | The sample week on the home page |
| `journal.ts` | Journal cards |
| `faq.ts` | Contact-page questions |

Colors, type, radius, and light/dark tokens live in `src/index.css`.
`--background` is the cream paper, `--primary` is the deep green, and
`--warm` is the clay accent. Headings use Fraunces (`--font-heading`);
body text uses Inter (`--font-sans`).

The shared header, mobile menu, and footer are in
`src/components/layout/SiteLayout.tsx`. Pages are in `src/pages/`.

## Demo prototypes

`/demo` is labeled **Demo, sample data**. It sketches a parent planner
(with a printable week), a student today page, a tinker-lab checklist, a
page review, a session calendar, an admin list, and a Sign in with Google
button that does not contact Google. Mock data is in `src/content/demo/`.
A few choices are kept in `localStorage` on this browser. Nothing is uploaded.

Do not put secrets or personal family data in this repository.

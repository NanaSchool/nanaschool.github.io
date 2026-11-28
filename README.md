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
- Nunito and Caveat, self-hosted with `@fontsource-variable` packages

There is no backend, no analytics, and no paid service.

## v1 screens

The app-first routes use sample data from `src/content/demo/tinker.ts` and
`users.ts`. State lives in this browser (`src/lib/course-state.ts`), and
"Reset demo data" clears it.

| Route | Screen |
| --- | --- |
| `/` | Home with Learner, Mentor, Nana, and Tutors entries |
| `/today` | Learner: one next task, Telegram handoff copy, streak |
| `/mentor` | Mentor home: the one next thing |
| `/mentor/materias` | Escuela: subject, course, unit, session, with DBA chips; "Mis materias / Todas" follows the sample user's ACL |
| `/mentor/materias/:subjectId` | Plan de curso of a subject; only Tinker Lab (`tl`) can be reordered |
| `/mentor/tinker` | Alias of `/mentor/materias/tl` |
| `/mentor/units/:id` | Unit view: sessions and pack status (Approve and print for `tl-7-u1`; other units show an empty pack) |
| `/mentor/units/:id/guides` | Mentor guide beside a child-guide print preview |
| `/mentor/units/:id/rubric` | Rubric builder |
| `/mentor/review/:id` | Photo, rubric, Tutor-bot draft, confirmation |
| `/look-ahead` | Weeks ahead; `?view=nana` for the light Nana view |
| `/tutors` | Light tutors page |

Old Tinker Lab ids still work: `/mentor/units/u1`..`u5` (and `/guides`,
`/rubric`) redirect through `legacyUnitIds`, and `/mentor/review/rv-u2-s1`
redirects to `rv-tl-7-u1-s1`. Saved course state moved to the
`nanaschool-v1-course-g7` key, so state saved under the old ids is ignored.

The language toggle in the header picks a sample user and flips that
person's language preference in local state. It does not translate screens.
There is no backend, auth, PWA, or live Telegram or Tutor-bot hookup.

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
Node 20, runs `npm ci`, lint, tests, `npm run build`, and the link check,
then uploads `dist/` with `actions/upload-pages-artifact` and publishes it
with `actions/deploy-pages`. Pages is configured to deploy from GitHub
Actions. Demo pages are loaded with `React.lazy`, so the home page does
not download them up front.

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

Every demo page shows a **Sample data** banner and a **Reset demo data**
button. Nothing is uploaded.

- `/demo/planner` moves items between days by drag, arrow keys, or the Day
  menu. It has subject filters, a progress bar, and **Print this week**.
- `/demo/today` can open the camera (`accept="image/*"` and
  `capture="environment"`), rotate and crop a preview, and mark the day
  submitted. The photo stays on the device.
- `/demo/review` lists submitted days and can add a comment and a 1–3
  rating that shows on Today.
- `/demo/tinker` has three sample projects, materials, a step view, photo
  placeholders, and a printable "What I learned" box.
- `/demo/calendar` is a month of sample sessions: Piano lesson, Math tutor,
  and Tinker Lab. Phones get a list. Wider screens get the grid.
- `/demo/admin` can add, edit, and remove sample people, edit a week
  template, and filter printables by tag.

Mock data is in `src/content/demo/`. Saved choices use `localStorage`
under the keys in `src/lib/demo-storage.ts`.

Do not put secrets or personal family data in this repository.

# NanaSchool

NanaSchool is a small website for a homeschool: music, the Tinker Lab,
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

The app-first routes use example data (grade 7, learner Antonia) from
`src/content/demo/grade7.ts`, plus `tinker.ts` and `users.ts`. State lives in
this browser (`src/lib/course-state.ts`), and "Reset demo data" clears it.
Every screen that shows the grade 7 data carries the "Datos de ejemplo" /
"Example data" badge (`ExampleDataBadge`).

| Route | Screen |
| --- | --- |
| `/` | Home with Learner, Mentor, Nana, and Mentores entries, a link to the school, and the "About the school" block |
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
| `/mentores` | Mentors of each subject, and a note on the Tutor bot |
| `/tutors` | Redirects to `/mentores` |
| `/programs` | Asignaturas / Subjects: the 8 grade 7 subjects with mentors, course, unit count, source document, and DBA total |
| `/about`, `/journal*`, `/contact` | Older sample pages, kept with the new vocabulary |
| `/demo*` | Older prototypes (English), see below |

Redirects: `/tutors` to `/mentores`, plus the old unit and review ids below.

Old Tinker Lab ids still work: `/mentor/units/u1`..`u5` (and `/guides`,
`/rubric`) redirect through `legacyUnitIds`, and `/mentor/review/rv-u2-s1`
redirects to `rv-tl-7-u1-s1`. Saved course state moved to the
`nanaschool-v1-course-g7` key, so state saved under the old ids is ignored.

There is no backend, auth, PWA, or live Telegram or Tutor-bot hookup.

### Language

The language toggle in the header picks a sample user and flips that
person's language (saved in `localStorage`). Mentor and Nana screens start
in Spanish, Mauro's and Antonia's in English. Strings go through a small
typed dictionary: `src/lib/i18n.ts` (`useLang`, `translate`) with
`src/content/i18n/es.ts` (source of the keys) and `en.ts`. A key missing from
`en.ts` fails typecheck. Grade 7 titles are content and stay as written, and
Tinker Lab content (guides, printables, page text, sessions) stays English
even when the interface is in Spanish. The `/demo*` pages are English only.

### Glossary

| Spanish | English | Replaces |
| --- | --- | --- |
| Escuela | School | |
| Asignatura / Materia | Subject | area, program |
| Curso (Taller = a course with one unit) | Course (Workshop) | |
| Plan de curso | Syllabus | course arc |
| Unidad | Unit | lesson |
| Paquete de unidad | Unit pack (mentor guide, student guide, rubric) | lesson plan |
| Sesión | Session (about 45 minutes) | |
| Actividad | Activity | step |
| Página | Page (printed sheet, code like `TL-U1-S1-P1`) | |
| Entrega / Revisión | Submission (photo) / Review | |
| Administrador, Mentor ("maestro" for Piano and Chelo), Estudiante | Admin, Mentor, Learner | tutor, teacher, parent |

"Tutor" means only the Tutor bot, which drafts reviews. There is no human
Tutor or Teacher role.

### Roles and the ACL

`src/content/demo/users.ts` lists the sample users (Mauro, Nana, Patricia,
Kenny, Andrés, Antonia). Each has `isAdmin` and a default language. The ACL
`subjectMentors` maps a person to the subjects they mentor, derived from the
`mentors` of each subject in `grade7.ts`. Admins are Mauro and Nana; Lenguaje
and Inglés have no mentor yet ("Sin mentor todavía"). `/mentor/materias`
starts on "Mis asignaturas" for mentors and on "Todas" for admins.

The example data is in `src/content/demo/grade7.ts`: 8 subjects, one course
each, 3 units per course (4 in Ciencias Naturales), and 3 sessions for one
unit per subject (every Ciencias unit has sessions). The DBA mapping was
reviewed by Mr Feynman. Units without a DBA may note the 2006 Estándares.
Inglés DBA numbers are unofficial pending the official PDF. Piano and Chelo
titles are placeholders.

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
| `site.ts` | Name, promise, and titles of the older pages |
| `nav.ts` | Persona entries and footer links (labels come from the dictionary) |
| `i18n/es.ts`, `i18n/en.ts` | UI strings in Spanish and English |
| `demo/grade7.ts` | The 8 subjects, courses, units, sessions (feeds `/programs` too) |
| `about.ts` | Philosophy, approach, and values |
| `week.ts` | A sample week (not shown right now) |
| `journal.ts` | Journal cards |
| `faq.ts` | Contact-page questions |

Colors, type, radius, and light/dark tokens live in `src/index.css`.
`--background` is the cream paper, `--primary` is the deep green, and
`--warm` is the clay accent. Headings use Fraunces (`--font-heading`);
body text uses Inter (`--font-sans`).

The shared header, mobile menu, and footer are in
`src/components/layout/SiteLayout.tsx`. Pages are in `src/pages/`.

## Demo prototypes

Every demo page shows a **Sample data** banner, an **Example data** badge,
and a **Reset demo data** button. Nothing is uploaded. These pages are in
English and use the same vocabulary: subjects, activities, workshops, units.

- `/demo/planner` moves items between days by drag, arrow keys, or the Day
  menu. It has subject filters, a progress bar, and **Print this week**.
- `/demo/today` can open the camera (`accept="image/*"` and
  `capture="environment"`), rotate and crop a preview, and mark the day
  submitted. The photo stays on the device.
- `/demo/review` lists submitted days and can add a comment and a 1–3
  rating that shows on Today.
- `/demo/tinker` has three sample workshops (marble run, paper-clip switch,
  ruler balance), materials, an activity view, photo placeholders, and a
  printable "What I learned" box.
- `/demo/calendar` is a month of sample sessions: Piano, Math mentor, and
  Tinker Lab. Phones get a list. Wider screens get the grid.
- `/demo/admin` lists Admin (Mauro, Nana), Mentor (per subject, from the
  ACL), and Learner (Antonia); it can edit them, edit a week template, and
  filter unit packs and printables by tag. State is under the
  `nanaschool-demo-admin-v2` key; older saved admin state is ignored.

Mock data is in `src/content/demo/`. Saved choices use `localStorage`
under the keys in `src/lib/demo-storage.ts`.

Do not put secrets, ages, birthdates, or surnames in this repository.

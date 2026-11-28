import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { mentorRoutes } from "./route-data.mjs";

const origin = "https://nanaschool.github.io";
const shell = readFileSync("dist/index.html", "utf8");

function journalRoutes() {
  const source = readFileSync(
    new URL("../src/content/journal.ts", import.meta.url),
    "utf8",
  );
  const pages = [];
  const pattern =
    /slug:\s*"([^"]+)"[\s\S]*?title:\s*"([^"]+)"[\s\S]*?summary:\s*"([^"]+)"/g;
  for (const match of source.matchAll(pattern)) {
    pages.push({
      path: `/journal/${match[1]}`,
      title: `${match[2]} — NanaSchool`,
      description: match[3],
    });
  }
  if (pages.length === 0) {
    throw new Error("No journal entries found to prerender.");
  }
  return pages;
}

const routes = [
  {
    path: "/",
    title: "NanaSchool",
    description:
      "NanaSchool is a family homeschool app: pick Learner, Mentor, Nana, or Mentores and open the one next thing. Sample data only.",
  },
  {
    path: "/today",
    title: "Today — NanaSchool",
    description:
      "Antonia's one next task, the page to open, and how to send a photo in Telegram. Sample data only.",
  },
  {
    path: "/mentor",
    title: "Mentor — NanaSchool",
    description:
      "The mentor home: one next thing, your subjects, the syllabus, the Unit 1 guides, and the look-ahead. Example data only.",
  },
  {
    path: "/mentor/tinker",
    title: "Syllabus — NanaSchool",
    description:
      "The Tinker Lab syllabus as an ordered board of units with status and duration estimates. Example data only.",
  },
  {
    path: "/look-ahead",
    title: "Look-ahead — NanaSchool",
    description:
      "A forward view of the weeks to come: what is ready to print, in progress, or waiting on review. Not a day timetable. Sample data only.",
  },
  {
    path: "/mentores",
    title: "Mentores — NanaSchool",
    description:
      "Cada asignatura con sus mentores. El Tutor bot solo redacta borradores de revisión. Datos de ejemplo.",
  },
  {
    // Redirects to /mentores in the app; the page exists so old links load.
    path: "/tutors",
    title: "Mentores — NanaSchool",
    description:
      "Cada asignatura con sus mentores. El Tutor bot solo redacta borradores de revisión. Datos de ejemplo.",
  },
  {
    path: "/about",
    title: "About — NanaSchool",
    description:
      "Sample notes on a family homeschool: hands-on learning, handwriting first, and a bilingual home.",
  },
  {
    path: "/programs",
    title: "Programs — NanaSchool",
    description:
      "Sample programs for music, a tinker lab, and core studies, each with an age range, a format, and a sample project.",
  },
  {
    path: "/journal",
    title: "Journal — NanaSchool",
    description:
      "A sample grid of future NanaSchool project notes. These entries are placeholders, not real student work.",
  },
  {
    path: "/contact",
    title: "Contact — NanaSchool",
    description:
      "A sample contact form that does not send, plus common questions about this family homeschool site.",
  },
  {
    path: "/demo",
    title: "Demo — NanaSchool",
    description:
      "Sample prototypes for a homeschool planner, a student today page, a tinker lab, and an admin list. Demo data only.",
  },
  {
    path: "/demo/planner",
    title: "Planner demo — NanaSchool",
    description:
      "A sample parent week view with statuses, notes, and a printable materials list. Stored in this browser only.",
  },
  {
    path: "/demo/today",
    title: "Today demo — NanaSchool",
    description:
      "A sample student page for today's tasks, a photo preview that is not uploaded, and past feedback.",
  },
  {
    path: "/demo/tinker",
    title: "Tinker Lab demo — NanaSchool",
    description:
      "A sample project checklist for a cardboard marble run. Checks stay in this browser.",
  },
  {
    path: "/demo/review",
    title: "Review demo — NanaSchool",
    description:
      "A sample page review: a placeholder worksheet, a short comment, and a 1 to 3 rating saved in this browser.",
  },
  {
    path: "/demo/calendar",
    title: "Calendar demo — NanaSchool",
    description:
      "A sample month of sessions: piano lesson, math tutor, and Tinker Lab. No real names.",
  },
  {
    path: "/demo/admin",
    title: "Admin demo — NanaSchool",
    description:
      "A sample role allowlist and a library of plans and printables. No real accounts.",
  },
  {
    path: "/demo/sign-in",
    title: "Sign in demo — NanaSchool",
    description:
      "A placeholder Sign in with Google button. It does not contact Google.",
  },
  ...journalRoutes(),
  ...mentorRoutes(),
];

function escapeAttr(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
}

function replaceMeta(html, attribute, name, value) {
  const pattern = new RegExp(
    `<meta\\b[^>]*\\b${attribute}\\s*=\\s*"${name}"[^>]*>`,
    "i",
  );
  const tag = html.match(pattern);
  if (!tag) {
    throw new Error(`Built index.html is missing meta ${attribute}="${name}".`);
  }
  const next = tag[0].replace(
    /content\s*=\s*"[^"]*"/,
    `content="${escapeAttr(value)}"`,
  );
  return html.replace(tag[0], next);
}

export function pageHtml(route) {
  const url = `${origin}${route.path === "/" ? "/" : route.path}`;
  let html = shell;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(route.title)}</title>`);
  html = replaceMeta(html, "name", "description", route.description);
  html = replaceMeta(html, "property", "og:title", route.title);
  html = replaceMeta(html, "property", "og:description", route.description);
  html = replaceMeta(html, "property", "og:url", url);
  html = replaceMeta(html, "name", "twitter:title", route.title);
  html = replaceMeta(html, "name", "twitter:description", route.description);
  return html;
}

for (const route of routes) {
  const html = pageHtml(route);
  if (route.path === "/") {
    writeFileSync("dist/index.html", html);
    continue;
  }
  // Directory index keeps /route/ at 200. The sibling .html file makes
  // /route itself 200 on GitHub Pages instead of a 301 to the slash URL.
  const relative = route.path.slice(1);
  const directoryFile = join("dist", relative, "index.html");
  mkdirSync(dirname(directoryFile), { recursive: true });
  writeFileSync(directoryFile, html);
  const extensionFile = join("dist", `${relative}.html`);
  mkdirSync(dirname(extensionFile), { recursive: true });
  writeFileSync(extensionFile, html);
}

writeFileSync(
  "dist/404.html",
  pageHtml({
    path: "/404",
    title: "Page not found — NanaSchool",
    description: "That address does not exist on the NanaSchool site.",
  }),
);

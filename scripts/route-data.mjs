import { readFileSync } from "node:fs";

// Reads ids from the sample data so parameterized routes can be prerendered
// without importing TypeScript.
function read(file) {
  return readFileSync(new URL(`../src/content/demo/${file}`, import.meta.url), "utf8");
}
const grade7 = read("grade7.ts");
const tinker = read("tinker.ts");

const all = (source, pattern) => [...source.matchAll(pattern)].map((m) => m[1]);

// Subjects: `id: "mat",` followed by `name:`. Units: `id: "mat-7-u1"`.
export const subjectIds = all(grade7, /\bid:\s*"([a-z]+)",\s*\n\s*name:/g);
export const allUnitIds = all(grade7, /\bid:\s*"([a-z]+-7-u\d+)"/g);
// Units with their own guides and rubric pages (the Tinker Lab course).
export const unitIds = all(tinker, /\bid:\s*"(tl-7-u\d+)"/g);
export const reviewIds = all(tinker, /\bid:\s*"(rv-[^"]+)"/g);
// Old ids that redirect to the new ones.
export const legacyUnitIds = all(grade7, /^\s+(u\d+):\s*"/gm);
export const legacyReviewIds = all(tinker, /^\s+"(rv-[^"]+)":\s*"/gm);

if (
  subjectIds.length === 0 ||
  allUnitIds.length === 0 ||
  unitIds.length === 0 ||
  reviewIds.length === 0 ||
  legacyUnitIds.length === 0 ||
  legacyReviewIds.length === 0
) {
  throw new Error("No subjects, units or reviews found in the sample data.");
}

/** Every v1 mentor route that takes an id. */
export function mentorRoutes() {
  const routes = [
    {
      path: "/mentor/materias",
      title: "Escuela — NanaSchool",
      description:
        "La escuela por dentro: asignaturas, cursos, unidades y sesiones, con los DBA de cada unidad. Datos de ejemplo.",
    },
  ];
  for (const id of subjectIds) {
    routes.push({
      path: `/mentor/materias/${id}`,
      title: "Plan de curso — NanaSchool",
      description:
        "El plan de curso de una asignatura: sus unidades en orden, con estado. Datos de ejemplo.",
    });
  }
  for (const id of allUnitIds) {
    routes.push({
      path: `/mentor/units/${id}`,
      title: "Unit — NanaSchool",
      description:
        "A unit's ordered sessions, the status of its pack, and the approve step. Example data only.",
    });
  }
  for (const id of unitIds) {
    routes.push(
      {
        path: `/mentor/units/${id}/guides`,
        title: "Unit guides — NanaSchool",
        description: "Mentor guide and child-guide print preview for a unit. Example data only.",
      },
      {
        path: `/mentor/units/${id}/rubric`,
        title: "Unit rubric — NanaSchool",
        description:
          "Rubric builder for a unit: three to five criteria in kid wording with four levels. Example data only.",
      },
    );
  }
  // Old ids redirect inside the app; the pages exist so old links load.
  for (const id of legacyUnitIds) {
    routes.push(
      {
        path: `/mentor/units/${id}`,
        title: "Unit — NanaSchool",
        description: "Old unit link. It opens the current unit. Example data only.",
      },
      {
        path: `/mentor/units/${id}/guides`,
        title: "Unit guides — NanaSchool",
        description: "Old unit link. It opens the current guides. Example data only.",
      },
      {
        path: `/mentor/units/${id}/rubric`,
        title: "Unit rubric — NanaSchool",
        description: "Old unit link. It opens the current rubric. Example data only.",
      },
    );
  }
  for (const id of [...reviewIds, ...legacyReviewIds]) {
    routes.push({
      path: `/mentor/review/${id}`,
      title: "Review — NanaSchool",
      description:
        "A sample photo, a rubric with Tutor-bot draft levels, and the mentor's confirmation. Example data only.",
    });
  }
  return routes;
}

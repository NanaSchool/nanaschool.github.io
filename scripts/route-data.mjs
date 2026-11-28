import { readFileSync } from "node:fs";

// Reads ids from the Tinker sample data so parameterized routes can be
// prerendered without importing TypeScript.
const source = readFileSync(
  new URL("../src/content/demo/tinker.ts", import.meta.url),
  "utf8",
);

export const unitIds = [...source.matchAll(/\bid:\s*"(u\d+)"/g)].map((m) => m[1]);
export const reviewIds = [...source.matchAll(/\bid:\s*"(rv-[^"]+)"/g)].map(
  (m) => m[1],
);

if (unitIds.length === 0 || reviewIds.length === 0) {
  throw new Error("No units or reviews found in src/content/demo/tinker.ts.");
}

/** Every v1 mentor route that takes an id. */
export function mentorRoutes() {
  const routes = [];
  for (const id of unitIds) {
    const n = id.slice(1);
    routes.push(
      {
        path: `/mentor/units/${id}`,
        title: `Unit ${n} — NanaSchool`,
        description: `Unit ${n} of the Tinker Lab arc: ordered sessions, pack status, and the approve step. Sample data only.`,
      },
      {
        path: `/mentor/units/${id}/guides`,
        title: `Unit ${n} guides — NanaSchool`,
        description: `Mentor guide and child-guide print preview for unit ${n}. Sample data only.`,
      },
      {
        path: `/mentor/units/${id}/rubric`,
        title: `Unit ${n} rubric — NanaSchool`,
        description: `Rubric builder for unit ${n}: three to five criteria in kid wording with four levels. Sample data only.`,
      },
    );
  }
  for (const id of reviewIds) {
    routes.push({
      path: `/mentor/review/${id}`,
      title: "Review — NanaSchool",
      description:
        "A sample photo, a rubric with Tutor-bot draft levels, and the mentor's confirmation. Sample data only.",
    });
  }
  return routes;
}

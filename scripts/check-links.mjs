import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { mentorRoutes } from "./route-data.mjs";

const prerender = readFileSync(
  new URL("./prerender-routes.mjs", import.meta.url),
  "utf8",
);
const journal = readFileSync(
  new URL("../src/content/journal.ts", import.meta.url),
  "utf8",
);

const known = new Set(
  [...prerender.matchAll(/path:\s*"([^"]+)"/g)].map((match) => match[1]),
);
for (const match of journal.matchAll(/slug:\s*"([^"]+)"/g)) {
  known.add(`/journal/${match[1]}`);
}
known.add("/");
for (const route of mentorRoutes()) known.add(route.path);

function filesUnder(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...filesUnder(path));
    else if (/\.(tsx|ts)$/.test(entry.name)) found.push(path);
  }
  return found;
}

const linkPattern = /(?:\bto|\bhref)\s*[:=]\s*["'](\/[^"'#?]*)/g;
const missing = [];
for (const file of filesUnder("src")) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(linkPattern)) {
    const path = match[1] === "" ? "/" : match[1];
    if (!known.has(path)) missing.push(`${file} -> ${path}`);
  }
}

const missingFiles = [];
if (existsSync("dist/index.html")) {
  for (const path of known) {
    if (path === "/404") continue;
    const relative = path === "/" ? "index.html" : `${path.slice(1)}.html`;
    if (!existsSync(join("dist", relative))) {
      missingFiles.push(relative);
    }
  }
}

if (missing.length || missingFiles.length) {
  console.error(missing.concat(missingFiles).join("\n"));
  process.exit(1);
}

console.log(`Checked ${known.size} routes.`);

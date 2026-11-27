import { copyFileSync } from "node:fs";

// GitHub Pages serves 404.html for unknown paths and keeps the requested URL,
// so a copy of the app shell lets the client router handle deep links.
copyFileSync("dist/index.html", "dist/404.html");

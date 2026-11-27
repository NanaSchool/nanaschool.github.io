# nanaschool.github.io

NanaSchool is a family homeschool site. The app is React, Vite, and TypeScript,
built on every push to `main` and published to https://nanaschool.github.io/.

## Local development

```bash
npm install
npm run dev
```

## Deploy

Pushing to `main` runs `.github/workflows/pages.yml`: Node 20, `npm ci`,
`npm run build`, then GitHub Pages deploys the `dist/` folder. The build
copies `dist/index.html` to `dist/404.html` so deep links open the app.

Do not put secrets or personal family data in this repository.

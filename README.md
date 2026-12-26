# Shabd Vasudeva — Portfolio

A personal portfolio for Shabd Vasudeva, focused on Android development, embedded systems, reverse engineering, and related projects.

The site is built with Next.js App Router and TypeScript, uses Tailwind CSS, and supports a static export suitable for GitHub Pages.

## Live site

https://shabdvasudeva.github.io

## Technology

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- GitHub Pages

## Local development

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Checks and build

```bash
npm run typecheck
npm run build
```

The production build creates a static export in `out/`.

## Project structure

```text
src/
  app/          Pages, metadata, and global styles
  components/   Portfolio sections and reusable UI
  data/         Portfolio and APW Labs content
  lib/          Configuration, data helpers, and structured metadata
public/
  assets/       Images, downloads, and other public files
.github/
  workflows/    GitHub Pages deployment
```

## Updating content

Most portfolio information is maintained in `src/data/portfolio.ts`. The APW Labs section is maintained in `src/data/apw.ts`.

Public media and documents belong in `public/assets/`. The resume configured by the portfolio data should be placed at `public/assets/Shabd_Vasudeva_CV.pdf`.

## Deployment

The included GitHub Actions workflow builds and deploys the site to GitHub Pages on pushes to `main`, or through workflow dispatch.

Configure Pages to use **GitHub Actions** as the deployment source. For a project site, repository variables can override the configured base path and public URL:

- `NEXT_PUBLIC_BASE_PATH`
- `NEXT_PUBLIC_SITE_URL`

# Portfolio

A modern, static portfolio site built with [Astro](https://astro.build), Tailwind CSS, and TypeScript. Optimized for [Cloudflare Pages](https://pages.cloudflare.com).

## Features

- **Static by default** — No server runtime; ideal for Cloudflare Pages
- **Content Collections** — Projects stored as Markdown/MDX in `src/content/projects`
- **SEO** — Meta tags, Open Graph, and a static sitemap
- **Mobile responsive** — Clean layout across screen sizes
- **Minimal JS** — Fast loads; add islands only where needed

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- npm (or pnpm/yarn)

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

## Build

```bash
npm run build
```

Output is in `dist/` (static files only).

## Preview production build

```bash
npm run preview
```

---

## How to add a project

1. Create a new file in `src/content/projects/`, e.g. `my-project.md` (or `.mdx` for JSX/components).

2. Add frontmatter and body:

```yaml
---
title: My Project
description: A short description for cards and SEO.
tech:
  - Astro
  - TypeScript
github: https://github.com/username/repo
live: https://demo.example.com
featured: true
cover: /images/my-project-cover.jpg
pubDate: 2024-03-01
---

Your project story and details in Markdown here.
```

3. **Fields:**
   - `title` (required)
   - `description` (required)
   - `tech` (required) — array of strings
   - `github` (optional) — URL
   - `live` (optional) — URL
   - `featured` (optional) — `true` to show on the home page
   - `cover` (required) — path to image in `public/`, e.g. `/images/cover.jpg`
   - `pubDate` / `updatedDate` (optional) — dates for ordering and display

4. Put images in `public/images/` and reference them as `/images/filename.ext`.

5. Re-run `npm run dev` or `npm run build`; the project will appear on `/projects` and (if `featured`) on the home page.

6. If you use the static sitemap, add the new project URL to `public/sitemap.xml`.

---

## Deploy to Cloudflare Pages

### Option A: Git integration (recommended)

1. Push this repo to GitHub/GitLab.
2. In [Cloudflare Dashboard](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repo and branch.
4. Build settings:
   - **Framework preset:** None (or Astro if listed)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** (leave blank if repo root)
   - **Environment variables:** Add `NODE_VERSION` = `18` (or 20) if needed.

5. Save and deploy. Cloudflare will build and serve the `dist/` output.

### Option B: Wrangler CLI

1. Install Wrangler: `npm i -g wrangler`
2. Build: `npm run build`
3. Deploy: `npx wrangler pages deploy dist --project-name=portfolio`

### Post-deploy

- Set your production URL in `astro.config.mjs`: update `site: 'https://your-project.pages.dev'` (or your custom domain) so the sitemap and canonical URLs are correct.

---

## Project structure

```
src/
  components/     # Reusable UI (Navbar, Footer, ProjectCard, etc.)
  content/
    projects/     # Markdown/MDX project entries
  layouts/        # BaseLayout
  pages/          # Routes (index, projects, about, 404)
  styles/         # Global CSS
public/
  images/         # Static images and project covers
```

## Tech stack

- [Astro](https://astro.build) (static output)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)
- [MDX](https://mdxjs.com) for project content
- A static `sitemap.xml` in `public/` (update URLs when you add projects or change `site` in `astro.config.mjs`)

## License

MIT (or your choice).

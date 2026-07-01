# Agents Guide

## Critical: Next.js version mismatch

This is Next.js **16.2.9** with React 19. APIs, conventions, and file structure differ from older Next.js. Before writing any code, read the relevant guide in `node_modules/next/dist/docs/` (organized by `01-app/`, `02-pages/`, `03-architecture/`, `04-community/`). Heed deprecation notices.

## Commands

```bash
pnpm dev          # dev server on localhost:3000
pnpm build        # production build
pnpm lint         # ESLint (eslint-config-next + core-web-vitals + typescript)
```

No test runner is configured yet. No `test` script in package.json.

## Project structure

- `src/app/` — App Router pages and layouts (routes are file-based)
- Path alias: `@/*` → `./src/*`
- Styling: Tailwind CSS 4 via PostCSS, configured in `postcss.config.mjs`
- Fonts: Geist Sans + Geist Mono, loaded via `next/font/google` in `layout.tsx`
- TypeScript: strict mode enabled, `noEmit: true`

## Toolchain details

- Package manager: **pnpm** (lockfile present; workspace yaml exists but is minimal — for build allowlist config only)
- ESLint: flat config (`eslint.config.mjs`), uses `eslint-config-next` core-web-vitals + typescript presets
- No Prettier, no test framework, no CI workflows configured

## Spec-kit integration

This repo uses spec-kit for specification-driven development:

- `.specify/` — specs, templates, workflows, and constitution
- `.specify/memory/constitution.md` — project principles (code quality, testing, UX consistency, performance). Check this before making architectural decisions.
- `.opencode/commands/speckit.*.md` — available spec-kit commands (specify, plan, tasks, implement, etc.)
- Feature specs live in `specs/` directories created by spec-kit commands

## Conventions

- Next.js App Router: `src/app/` is the entry point, use Server Components by default, mark client components with `"use client"`
- `next-env.d.ts` is auto-generated — do not edit
- `.next/` and `out/` are build artifacts — do not commit

## Blog architecture

- `src/server/` — server-side logic (posts.ts, tags.ts, metadata.ts, rss.ts)
- `src/components/` — shared React components (post-card, tag-list, theme-toggle, site-header/footer)
- `src/content/posts/` — Markdown posts with YAML frontmatter (title, date, summary, coverImage, tags)
- Dark mode: ThemeProvider context + localStorage persistence, toggle in header
- RSS: `/rss.xml` Route Handler using `rss` package
- SEO: OG images, JSON-LD structured data, sitemap.xml, robots.txt
- Styling: Tailwind CSS 4 with `@tailwindcss/typography` for prose content

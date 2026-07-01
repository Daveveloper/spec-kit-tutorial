# Implementation Plan: Markdown Personal Blog

**Branch**: `001-markdown-blog` | **Date**: 2026-06-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-markdown-blog/spec.md`

## Summary

Build a personal blog using Next.js 16 (App Router) with Markdown-based content stored in the repository. Posts are statically generated at build time from `.md` files with YAML frontmatter. The blog is optimized for SEO (OG tags, JSON-LD, sitemap, robots.txt), responsive across mobile/tablet/desktop, supports dark mode, and includes tag-based filtering and an RSS feed. Server-side logic lives in `src/server/`. No authentication or CMS for v1.

## Technical Context

**Language/Version**: TypeScript 5.x, React 19, Node.js 18+

**Primary Dependencies**: Next.js 16.2.9 (App Router), Tailwind CSS 4, `next-mdx-remote` or `gray-matter` + `remark`/`rehype` for Markdown parsing

**Storage**: Filesystem (Markdown files in `src/content/posts/`)

**Testing**: Vitest + React Testing Library (configured in Phase 2 tasks)

**Target Platform**: Static hosting (Vercel, Netlify, or similar)

**Project Type**: Web application (static site with server-side build logic)

**Performance Goals**: LCP <2.5s, Lighthouse 90+ on Performance/SEO/Accessibility, CLS <0.1

**Constraints**: No external database, no CMS, no auth. All content in repo. Images stored locally.

**Scale/Scope**: Single-author blog, ~50-100 posts expected

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Code Quality | ✅ PASS | TypeScript strict mode, ESLint configured, kebab-case files |
| II. Testing | ⚠️ PENDING | Test framework not yet configured; will be set up in tasks |
| III. UX Consistency | ✅ PASS | Responsive breakpoints defined, dark mode, accessibility in spec |
| IV. Performance | ✅ PASS | LCP, CLS, bundle size targets in spec |
| Framework (App Router) | ✅ PASS | User explicitly confirmed Next.js App Router |
| Styling (Tailwind) | ✅ PASS | Tailwind CSS already configured in project |
| State Management | ✅ PASS | Dark mode toggle via React hooks/Context, no external libs needed |
| Data Fetching (Server Components) | ✅ PASS | Markdown parsed at build time via Server Components |

**Gate Result**: PASS — no violations. No complexity tracking needed.

## Project Structure

### Documentation (this feature)

```text
specs/001-markdown-blog/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output (created by /speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── layout.tsx            # Root layout (HTML shell, fonts, theme provider)
│   ├── page.tsx              # Homepage — post listing with tag filter
│   ├── globals.css           # Tailwind imports + theme variables
│   ├── posts/
│   │   └── [slug]/
│   │       └── page.tsx      # Dynamic post page (MDX rendering)
│   ├── tags/
│   │   └── [tag]/
│   │       └── page.tsx      # Posts filtered by tag
│   └── rss.xml/
│       └── route.ts          # RSS feed generation (Route Handler)
├── components/
│   ├── post-card.tsx         # Post summary card for listing
│   ├── post-header.tsx       # Post title, date, reading time, tags
│   ├── tag-list.tsx          # Tag display + filter UI
│   ├── theme-toggle.tsx      # Dark mode toggle button
│   ├── site-header.tsx       # Blog header with nav + theme toggle
│   └── site-footer.tsx       # Blog footer
├── content/
│   └── posts/
│       └── *.md              # Markdown blog posts with YAML frontmatter
├── server/
│   ├── posts.ts              # Read/parse/markdown files, return typed Post objects
│   ├── tags.ts               # Extract and aggregate tags from all posts
│   ├── rss.ts                # RSS/Atom XML generation
│   └── metadata.ts           # SEO metadata generation (OG, JSON-LD, sitemap)
├── lib/
│   ├── types.ts              # Shared TypeScript types (Post, Tag, Author)
│   └── utils.ts              # Reading time calculator, date formatter, slug helper
└── test/
    └── setup.ts              # Test configuration (if needed)
```

**Structure Decision**: Single-project Next.js App Router layout. Server-side logic separated into `src/server/` for clarity per user request. No backend API routes needed — all data comes from filesystem at build time. `src/lib/` holds shared types and pure utility functions.

## Complexity Tracking

> No constitution violations to justify.

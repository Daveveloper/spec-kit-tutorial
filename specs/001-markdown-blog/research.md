# Research: Markdown Personal Blog

**Date**: 2026-06-30
**Feature**: 001-markdown-blog

## R1: Markdown Parsing Strategy

**Decision**: Use `gray-matter` for frontmatter extraction + `remark`/`rehype` ecosystem for Markdown-to-HTML conversion. Avoid `next-mdx-remote` since plain Markdown (not MDX) is sufficient for v1.

**Rationale**: `gray-matter` is the most widely used frontmatter parser for Node.js — lightweight, zero dependencies beyond `js-yaml` and `trim`. The `remark`/`rehype` pipeline is modular, supports syntax highlighting via `rehype-prism` or `shiki`, and allows custom plugins for image handling and link processing. This avoids pulling in MDX runtime overhead when no interactive components are needed in posts.

**Alternatives considered**:
- `next-mdx-remote`: Designed for remote MDX content; adds client-server boundary complexity unnecessary for filesystem-based posts.
- `unified` raw: More verbose setup but equivalent; `remark`/`rehype` are higher-level wrappers over `unified`.
- `marked`: Faster but less extensible; fewer security protections for untrusted content.

## R2: Dark Mode Implementation

**Decision**: Use Tailwind CSS 4 `dark:` variant with a React Context provider. Theme preference stored in `localStorage`. Default follows `prefers-color-scheme` media query.

**Rationale**: Tailwind 4 has native `dark:` variant support. A simple `ThemeProvider` context wraps the root layout. On mount, it reads `localStorage` (if set) or falls back to `prefers-color-scheme`. The toggle writes to `localStorage` and toggles a `dark` class on `<html>`. No external library needed.

**Alternatives considered**:
- `next-themes`: Popular but adds a dependency for trivial logic; our requirements are simple enough for a 30-line context provider.
- CSS-only `prefers-color-scheme`: No manual toggle support, fails FR-006a requirement.

## R3: RSS Feed Generation

**Decision**: Generate RSS feed via Next.js Route Handler at `/rss.xml/route.ts`. Use the `rss` npm package for XML generation.

**Rationale**: Route Handlers in App Router can generate arbitrary responses including XML. The `rss` package is mature and handles RSS 2.0/Atom encoding correctly. The feed is generated at build time (static) since posts don't change at runtime.

**Alternatives considered**:
- Manual XML string: Error-prone for edge cases (CDATA, encoding, enclosure tags).
- `feed` package: More features (Atom + JSON Feed) but heavier; `rss` is sufficient for RSS 2.0.

## R4: Sitemap & robots.txt

**Decision**: Generate `sitemap.xml` and `robots.txt` via Next.js metadata API or Route Handlers at build time.

**Rationale**: Next.js 16 supports `sitemap.ts` and `robots.ts` in the app directory for dynamic generation. Since all routes are known at build time, these can be static.

**Alternatives considered**:
- `next-sitemap` package: Adds build step complexity; native Next.js API is sufficient.

## R5: Syntax Highlighting in Code Blocks

**Decision**: Use `rehype-pretty-code` with `shiki` backend for syntax highlighting in Markdown code blocks.

**Rationale**: `rehype-pretty-code` wraps `shiki` and integrates cleanly into the `rehype` pipeline. `shiki` uses VS Code's TextMate grammars for accurate highlighting and supports theme switching (light/dark). Code blocks get semantic HTML with `data-language` attributes.

**Alternatives considered**:
- `rehype-prism`: Uses Prism.js — less accurate for some languages, no VS Code grammar support.
- `highlight.js`: Heavier bundle, less accurate than Shiki.

## R6: Image Handling

**Decision**: Use Next.js `<Image>` component for post images. Images referenced in Markdown get processed through `rehype-img` or a custom rehype plugin that replaces `<img>` with Next.js Image-compatible markup. For build-time static generation, use `next/image` with `unoptimized: false` and allow remote/local images.

**Rationale**: Constitution (Performance) requires Next.js Image component with sizing, WebP/AVIF, and lazy loading. A rehype plugin transforms standard Markdown `![alt](src)` into the appropriate markup.

**Alternatives considered**:
- External image CDN (Cloudinary, etc.): Adds service dependency; spec says images stored locally.

## R7: Reading Time Calculation

**Decision**: Implement a pure utility function in `src/lib/utils.ts` that counts words in Markdown content (stripping frontmatter and HTML) and divides by 200 WPM.

**Rationale**: Simple, deterministic, no dependencies. Runs at build time when posts are parsed.

## R8: Testing Framework

**Decision**: Configure Vitest + React Testing Library for unit and component tests. No test runner currently configured in the project.

**Rationale**: Vitest is the standard for Next.js/React projects in 2026, faster than Jest, and compatible with the existing ESLint setup. React Testing Library is the standard for component testing per constitution.

**Alternatives considered**:
- Jest: Slower, less ESM support; Vitest is the default for modern Vite-based setups.
- Playwright: For E2E testing — can be added later but not required for v1.

# Quickstart Validation Guide: Markdown Personal Blog

**Date**: 2026-06-30
**Feature**: 001-markdown-blog

## Prerequisites

- Node.js 18+ installed
- pnpm installed (project uses pnpm)
- Project dependencies installed: `pnpm install`

## Validation Scenarios

### V1: Post Rendering (User Story 1)

**Setup**: Create a test post at `src/content/posts/hello-world.md`:

```markdown
---
title: "Hello World"
date: "2026-06-30"
summary: "My first blog post."
coverImage: "/images/hello-world.jpg"
tags: ["intro"]
---

# Hello World

This is my **first** post with `code` and a list:

- Item 1
- Item 2

## Second Heading

More content here.
```

**Run**: `pnpm dev`

**Validate**:
1. Open `http://localhost:3000` — see "Hello World" in post listing with date, summary, reading time
2. Click "Hello World" — post renders with formatted headings, bold, inline code, list
3. Back button returns to homepage

**Expected**: Full Markdown rendering with correct typography. No broken layout.

---

### V2: SEO Metadata (User Story 2)

**Run**: `pnpm build && pnpm start`

**Validate**:
1. View page source of `/posts/hello-world`
2. Confirm `<title>`, `<meta name="description">`, OG tags, Twitter Card tags present
3. Confirm JSON-LD `<script type="application/ld+json">` block with BlogPosting schema
4. Confirm `<link rel="canonical">` present
5. Open `http://localhost:3000/sitemap.xml` — valid XML with all routes
6. Open `http://localhost:3000/robots.txt` — contains sitemap URL

**Expected**: All SEO metadata correct. Sitemap includes homepage + all posts + all tag pages.

---

### V3: Responsive Design (User Story 3)

**Run**: `pnpm dev`

**Validate** (use browser DevTools device toolbar):
1. **Mobile (375px)**: Single-column layout, readable text, no horizontal overflow, images scale down
2. **Tablet (768px)**: Content centered with comfortable margins
3. **Desktop (1280px)**: Max-width reading area, navigation fully visible

**Expected**: Layout adapts at all three breakpoints. No horizontal scrollbar at any width.

---

### V4: Dark Mode (FR-006a)

**Run**: `pnpm dev`

**Validate**:
1. Default state follows system color scheme
2. Click dark mode toggle — theme switches to dark
3. Refresh page — dark mode persists
4. Toggle back to light — persists after refresh
5. Check contrast in dark mode — text is readable against dark background

**Expected**: Toggle works, preference persists across refreshes, contrast meets WCAG AA.

---

### V5: Tag Filtering (User Story 4, FR-008)

**Setup**: Create a second post with a different tag.

**Run**: `pnpm dev`

**Validate**:
1. Homepage shows tags from all posts
2. Click a tag — only posts with that tag appear
3. Empty state shown if tag has no posts (create scenario by removing tag from posts)

**Expected**: Tag filter works correctly. Empty state displays friendly message.

---

### V6: RSS Feed (FR-009)

**Run**: `pnpm build && pnpm start`

**Validate**:
1. Open `http://localhost:3000/rss.xml`
2. Valid RSS 2.0 XML
3. Contains all published posts with title, link, description, pubDate

**Expected**: Feed is valid XML and includes all posts.

---

### V7: Performance (SC-001, SC-002, SC-003)

**Run**: `pnpm build && pnpm start`

**Validate**:
1. Run Lighthouse on homepage and a post page
2. Performance score >= 90
3. SEO score >= 90
4. Accessibility score >= 90
5. Check LCP < 2.5s in Lighthouse report

**Expected**: All Lighthouse scores above 90. Core Web Vitals within targets.

---

### V8: Error Handling (Edge Cases)

**Validate**:
1. Create a post with broken Markdown syntax — page renders without crashing, shows warning
2. Reference a missing image in a post — alt text displays, page does not break
3. Delete all posts — homepage shows empty state message

**Expected**: Graceful degradation for all error scenarios.

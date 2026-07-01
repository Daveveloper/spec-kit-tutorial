# Routes Contract: Markdown Personal Blog

**Date**: 2026-06-30
**Feature**: 001-markdown-blog

## Overview

This blog is a static site with no runtime API endpoints. All routes are rendered at build time. The "contracts" define the page routes, expected HTTP responses, and metadata output.

## Routes

### GET /

**Description**: Homepage — lists all published posts ordered by date (newest first).

**Response**: 200 HTML

**Expected Elements**:
- `<main>` with post listing
- Each post shows: title, date, summary, reading time, tags
- Tag filter UI (list of clickable tags)
- Dark mode toggle in header
- Empty state message if no posts exist

**Query Parameters**:
- `?tag=<tag-slug>` — Filter posts by tag (client-side or separate page at `/tags/[tag]`)

---

### GET /posts/[slug]

**Description**: Individual blog post page.

**Response**: 200 HTML (or 404 if slug not found)

**Expected Elements**:
- `<article>` with full Markdown content rendered as HTML
- Post header: title, date, reading time, tags
- Cover image (above the fold, priority loaded)
- Semantic HTML: `<article>`, `<header>`, `<main>`, `<footer>`

**Meta Tags** (per page):
- `<title>` — Post title + " | Blog Name"
- `<meta name="description">` — Post summary
- `<meta property="og:title">` — Post title
- `<meta property="og:description">` — Post summary
- `<meta property="og:image">` — Cover image URL
- `<meta property="og:type">` — "article"
- `<meta name="twitter:card">` — "summary_large_image"
- `<link rel="canonical">` — Canonical URL

**Structured Data** (JSON-LD):
```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "<post title>",
  "datePublished": "<ISO date>",
  "description": "<summary>",
  "image": "<cover image URL>",
  "author": {
    "@type": "Person",
    "name": "<author name>"
  }
}
```

---

### GET /tags/[tag]

**Description**: Posts filtered by a specific tag.

**Response**: 200 HTML (or 404 if tag not found)

**Expected Elements**:
- Tag name as page heading
- Filtered post list (same format as homepage)
- Back navigation to homepage
- Empty state if tag exists but has no posts (edge case: should not happen if tag list is derived from posts)

---

### GET /rss.xml

**Description**: RSS 2.0 feed of all published posts.

**Response**: 200 application/xml

**Expected Elements**:
- `<rss>` root with `version="2.0"`
- `<channel>` with blog title, description, link
- `<item>` for each post: title, link, description (summary), pubDate, guid

**Cache Headers**:
- `Cache-Control: public, max-age=3600, stale-while-revalidate=86400`

---

### GET /sitemap.xml

**Description**: XML sitemap for search engine discovery.

**Response**: 200 application/xml

**Expected Elements**:
- `<urlset>` with all page URLs
- Homepage: `<priority>1.0</priority>`, `<changefreq>daily</changefreq>`
- Post pages: `<priority>0.8</priority>`, `<changefreq>monthly</changefreq>`
- Tag pages: `<priority>0.5</priority>`, `<changefreq>weekly</changefreq>`

---

### GET /robots.txt

**Description**: Robots directives for crawlers.

**Response**: 200 text/plain

**Expected Content**:
```
User-agent: *
Allow: /

Sitemap: https://<domain>/sitemap.xml
```

---

## Error Responses

| Route | Error | Response |
|-------|-------|----------|
| `/posts/[slug]` | Post not found | 404 HTML with "Post not found" message and link to homepage |
| `/tags/[tag]` | Tag not found | 404 HTML with "Tag not found" message and link to homepage |
| Any route | Build-time missing image | Render alt text placeholder, do not break page |

## Image Contracts

Images referenced in Markdown posts:
- Stored in `public/images/` (or subdirectories)
- Referenced in frontmatter as `/images/...` (absolute from public root)
- Served via Next.js Image component with responsive sizing
- Format: WebP/AVIF via Next.js automatic format negotiation
- Lazy loading: below-the-fold images use `loading="lazy"`, cover/hero use `priority`

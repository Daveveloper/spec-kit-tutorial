# Data Model: Markdown Personal Blog

**Date**: 2026-06-30
**Feature**: 001-markdown-blog

## Entities

### Post

Represents a single blog article.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| slug | string | yes | URL-safe identifier derived from `.md` filename (e.g., `my-first-post`) |
| title | string | yes | Post title from frontmatter |
| date | string (ISO 8601) | yes | Publication date from frontmatter (`YYYY-MM-DD`) |
| summary | string | yes | Short excerpt from frontmatter (used in listing and OG tags) |
| coverImage | string | yes | Path to cover image from frontmatter (relative to `/public`) |
| tags | string[] | yes | Array of tag labels from frontmatter (can be empty array) |
| content | string | yes | Raw Markdown body (after frontmatter stripped) |
| readingTime | number | yes | Calculated at parse time: `Math.ceil(wordCount / 200)` minutes |

**Validation Rules**:
- `slug` MUST match `^[a-z0-9]+(?:-[a-z0-9]+)*$` (kebab-case, alphanumeric)
- `title` MUST NOT be empty
- `date` MUST be valid ISO 8601 date
- `summary` SHOULD be <= 160 characters (for OG tag display)
- `coverImage` MUST reference a file that exists in `public/` (build-time validation)

**Relationships**:
- A Post has many Tags (many-to-many via the `tags` array)

### Tag

Represents a content category.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | yes | Tag label (e.g., "javascript", "tutorial") |
| slug | string | yes | URL-safe version of name (e.g., "javascript", "tutorial") |
| postCount | number | yes | Number of posts with this tag (computed at build time) |

**Validation Rules**:
- `name` MUST match `^[a-zA-Z0-9_-]+$`
- Tags with zero posts MUST NOT appear in the tag list (FR-012, Edge Cases)

**Relationships**:
- A Tag belongs to many Posts

### Author

Represents the blog owner (single-author).

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | string | yes | Display name |
| bio | string | yes | Short biography (1-2 sentences) |
| avatar | string | yes | Path to avatar image (relative to `/public`) |

**Validation Rules**:
- Static data — defined once in a config file, not per-post
- Only one Author entity exists in v1

**Relationships**:
- An Author has many Posts (all posts belong to the single author)

## Frontmatter Schema

Each `.md` file in `src/content/posts/` MUST have this YAML frontmatter:

```yaml
---
title: "My First Post"
date: "2026-06-30"
summary: "A short description of the post for previews and SEO."
coverImage: "/images/first-post-cover.jpg"
tags: ["javascript", "tutorial"]
---
```

**Required fields**: title, date, summary, coverImage, tags
**Optional fields**: None in v1 (all required)

## State Transitions

Posts have no mutable state in v1 (static site). A post exists as a file on disk or it doesn't. No draft/published states — all posts in `src/content/posts/` are published at build time.

Future consideration: A `draft: true` frontmatter field could exclude posts from the build without removing the file.

## File-to-Entity Mapping

```
src/content/posts/
├── my-first-post.md       → Post { slug: "my-first-post", ... }
├── getting-started.md     → Post { slug: "getting-started", ... }
└── typescript-tips.md     → Post { slug: "typescript-tips", ... }
```

The filename (without `.md` extension) becomes the `slug`. This is deterministic and avoids slug collisions by filesystem constraint.

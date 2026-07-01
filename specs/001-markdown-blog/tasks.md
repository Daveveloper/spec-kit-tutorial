# Tasks: Markdown Personal Blog

**Input**: Design documents from `/specs/001-markdown-blog/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/routes.md, quickstart.md

**Tests**: Not explicitly requested in spec. Tasks focus on implementation. Test tasks can be added via a follow-up `/speckit.tasks` invocation if TDD approach is desired.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/` at repository root
- Server-side logic: `src/server/`
- Components: `src/components/`
- Pages: `src/app/`
- Content: `src/content/posts/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization, directory structure, and dependency installation

- [x] T001 Create directory structure per plan: `src/content/posts/`, `src/server/`, `src/components/`, `src/lib/`
- [x] T002 Install npm dependencies: `gray-matter`, `remark`, `remark-html`, `rehype-pretty-code`, `shiki`, `rss`, `@types/rss`
- [x] T003 [P] Configure Vitest in `vitest.config.ts` with React Testing Library support
- [x] T004 [P] Create `src/lib/types.ts` with Post, Tag, Author type definitions per data-model.md
- [x] T005 [P] Create `src/lib/utils.ts` with `calculateReadingTime(content: string): number`, `formatDate(iso: string): string`, `slugify(filename: string): string` utility functions
- [x] T006 Create a sample Markdown post at `src/content/posts/hello-world.md` with valid YAML frontmatter for testing

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core server-side logic and layout shell that ALL user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T007 [P] Create `src/server/posts.ts` — implement `getAllPosts(): Promise<Post[]>` and `getPostBySlug(slug: string): Promise<Post | null>` using gray-matter + remark/rehype pipeline
- [x] T008 [P] Create `src/server/tags.ts` — implement `getAllTags(): Promise<Tag[]>` and `getPostsByTag(tag: string): Promise<Post[]>` that aggregates tags from all posts
- [x] T009 [P] Create `src/server/metadata.ts` — implement `generatePostMetadata(post: Post)` returning OG tags, JSON-LD, and canonical URL data
- [x] T010 [P] Create `src/components/theme-provider.tsx` — React Context for dark mode with localStorage persistence and `prefers-color-scheme` default
- [x] T011 Update `src/app/layout.tsx` — wrap children in ThemeProvider, set up Geist fonts, add semantic `<header>`, `<main>`, `<footer>` shell with Tailwind classes
- [x] T012 [P] Create `src/components/site-header.tsx` — blog title/nav bar with ThemeToggle slot
- [x] T013 [P] Create `src/components/site-footer.tsx` — minimal footer with copyright

**Checkpoint**: Foundation ready — post parser works, theme provider active, layout shell in place. User story implementation can begin.

---

## Phase 3: User Story 1 — Read Blog Posts (Priority: P1) 🎯 MVP

**Goal**: Visitor sees a list of posts on homepage and can read individual posts with full Markdown rendering.

**Independent Test**: Open `localhost:3000` — see post listing. Click a post — see full rendered Markdown. Use browser back — return to listing.

### Implementation for User Story 1

- [x] T014 [P] [US1] Create `src/components/post-card.tsx` — displays post title, date, summary, reading time in a clickable card
- [x] T015 [P] [US1] Create `src/components/post-header.tsx` — displays title, date, reading time, tags above post content
- [x] T016 [US1] Update `src/app/page.tsx` — Server Component that calls `getAllPosts()`, renders list of PostCards, shows empty state if no posts
- [x] T017 [US1] Create `src/app/posts/[slug]/page.tsx` — dynamic route that calls `getPostBySlug()`, renders post header + HTML content, returns 404 if not found
- [x] T018 [US1] Create `src/app/not-found.tsx` — custom 404 page with "Post not found" message and link to homepage
- [x] T019 [US1] Create `src/app/tags/[tag]/page.tsx` — Server Component that calls `getPostsByTag()`, renders filtered post list with tag heading and back link

**Checkpoint**: At this point, User Story 1 is fully functional — posts list, post rendering, navigation, empty state, 404 handling all work.

---

## Phase 4: User Story 2 — SEO & Shareability (Priority: P2)

**Goal**: Posts include OG tags, Twitter Cards, JSON-LD structured data. Sitemap and robots.txt generated for crawlers.

**Independent Test**: View page source of a post — see all meta tags and JSON-LD. Open `/sitemap.xml` and `/robots.txt` — valid output.

### Implementation for User Story 2

- [x] T020 [P] [US2] Create `src/app/posts/[slug]/opengraph-image.tsx` or add `generateMetadata()` to `src/app/posts/[slug]/page.tsx` — dynamic OG/Twitter meta tags per post
- [x] T021 [US2] Add JSON-LD `<script type="application/ld+json">` block to `src/app/posts/[slug]/page.tsx` using BlogPosting schema from contracts/routes.md
- [x] T022 [P] [US2] Create `src/app/sitemap.ts` — Next.js metadata API sitemap generation with homepage, all posts, all tag pages
- [x] T023 [P] [US2] Create `src/app/robots.ts` — Next.js metadata API robots.txt with Allow all and sitemap URL
- [x] T024 [US2] Update `src/app/layout.tsx` — add default `<title>`, `<meta name="description">`, and canonical `<link>` via Next.js metadata export

**Checkpoint**: User Stories 1 AND 2 both work — posts render with full SEO metadata, sitemap and robots.txt accessible.

---

## Phase 5: User Story 3 — Responsive Design & Dark Mode (Priority: P3)

**Goal**: Blog is fully responsive at 375px/768px/1280px. Dark mode toggle works with system preference default and persists.

**Independent Test**: Load at 375px, 768px, 1280px — no overflow, readable text. Toggle dark mode — persists after refresh. Contrast meets WCAG AA.

### Implementation for User Story 3

- [x] T025 [P] [US3] Create `src/components/theme-toggle.tsx` — button that toggles dark/light, reads from and writes to localStorage, respects system preference on first load
- [x] T026 [US3] Update `src/components/site-header.tsx` — integrate ThemeToggle into header, ensure touch target >= 44x44px on mobile
- [x] T027 [US3] Audit and apply responsive Tailwind classes across `src/app/page.tsx`, `src/app/posts/[slug]/page.tsx`, `src/components/post-card.tsx` — mobile single-column, tablet centered, desktop max-width
- [x] T028 [US3] Update `src/app/globals.css` — add dark mode CSS custom properties for background, foreground, and prose colors
- [x] T029 [US3] Verify dark mode contrast on all components — text readable against dark backgrounds, images handled (no brightness blowout)

**Checkpoint**: All user stories complete — responsive design, dark mode, SEO, and core blog reading all functional.

---

## Phase 6: User Story 4 — Post Metadata & RSS (Priority: P4)

**Goal**: Posts show reading time and tags. Tag filtering works on homepage. RSS feed available at `/rss.xml`.

**Independent Test**: Post shows reading time and tags. Click tag on homepage — filtered list. Open `/rss.xml` — valid RSS 2.0 feed.

### Implementation for User Story 4

- [x] T030 [P] [US4] Create `src/components/tag-list.tsx` — renders clickable tag badges with post counts
- [x] T031 [US4] Update `src/app/page.tsx` — add TagList above post listing, implement client-side tag filtering or link to `/tags/[tag]`
- [x] T032 [P] [US4] Create `src/server/rss.ts` — implement `generateRSSFeed(posts: Post[]): string` using the `rss` package
- [x] T033 [US4] Create `src/app/rss.xml/route.ts` — Route Handler that calls `getAllPosts()`, generates RSS XML, returns with `Content-Type: application/xml` and cache headers

**Checkpoint**: All four user stories complete — reading, SEO, responsive/dark mode, metadata/RSS all functional.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements and validation across all stories

- [x] T034 [P] Create 2-3 additional sample posts in `src/content/posts/` with varied tags, code blocks, and images for realistic testing
- [x] T035 Validate `pnpm build` completes without errors
- [x] T036 Run quickstart.md validation scenarios V1-V8 — document results
- [x] T037 [P] Run Lighthouse audit on homepage and post page — verify scores >= 90 for Performance, SEO, Accessibility
- [x] T038 Code cleanup — remove unused imports, ensure zero ESLint warnings, verify no `any` types in `src/lib/types.ts`
- [x] T039 Update `AGENTS.md` with blog-specific development notes if needed

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
  - US1 (P1) is the MVP — must complete first
  - US2 (P2) depends on US1 (needs post pages for SEO metadata)
  - US3 (P3) depends on US1 (needs pages to make responsive)
  - US4 (P4) depends on US1 (needs posts to display metadata/RSS)
- **Polish (Phase 7)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) — no dependencies on other stories
- **User Story 2 (P2)**: Can start after US1 — adds SEO to existing post pages
- **User Story 3 (P3)**: Can start after US1 — adds responsive polish and dark mode to existing pages
- **User Story 4 (P4)**: Can start after US1 — adds metadata display and RSS feed

### Within Each User Story

- Components before pages (models → services → endpoints equivalent)
- Server logic before pages that consume it
- Core rendering before polish (responsive, dark mode)
- Story complete before moving to next priority

### Parallel Opportunities

- **Phase 1**: T003, T004, T005 can run in parallel (different files)
- **Phase 2**: T007, T008, T009, T010, T012, T013 can run in parallel (all different files)
- **Phase 3**: T014, T015 can run in parallel (different components)
- **Phase 4**: T020, T022, T023 can run in parallel (different files)
- **Phase 5**: T025 can run in parallel with T027
- **Phase 6**: T030, T032 can run in parallel (different files)

---

## Parallel Example: User Story 1

```bash
# Launch component creation together:
Task: "T014 Create post-card component in src/components/post-card.tsx"
Task: "T015 Create post-header component in src/components/post-header.tsx"

# Then sequentially:
Task: "T016 Update homepage to list posts in src/app/page.tsx"
Task: "T017 Create dynamic post page in src/app/posts/[slug]/page.tsx"
Task: "T018 Create 404 page in src/app/not-found.tsx"
Task: "T019 Create tag page in src/app/tags/[tag]/page.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Run `pnpm dev`, verify posts list and post rendering work
5. Deploy/demo if ready

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test SEO metadata → Deploy/Demo
4. Add User Story 3 → Test responsive + dark mode → Deploy/Demo
5. Add User Story 4 → Test tags + RSS → Deploy/Demo
6. Polish → Final validation → Production ready

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (core reading)
   - Developer B: User Story 2 (SEO metadata) — starts on post page after US1 basics land
   - Developer C: User Story 3 (responsive/dark mode) — starts on layout/components
3. US4 (tags/RSS) can start once US1 post listing exists
4. Final polish as a team

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- Constitution compliance: All tasks produce files in kebab-case, components in PascalCase, TypeScript strict mode throughout

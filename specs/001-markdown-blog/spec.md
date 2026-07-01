# Feature Specification: Markdown Personal Blog

**Feature Branch**: `001-markdown-blog`

**Created**: 2026-06-30

**Status**: Draft

**Input**: User description: "Quiero crear un blog personal basado en Markdown (.md) y optimizado para SEO y rendimiento, que sea responsive."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Read Blog Posts (Priority: P1)

A visitor opens the blog from any device and sees a list of recent posts. They tap/click on a post title and the full article renders with proper formatting (headings, code blocks, images, lists). They can navigate back to the home list.

**Why this priority**: Reading content is the core value of a blog. Without this, no other feature matters.

**Independent Test**: Open the blog on mobile, tablet, and desktop. Verify the post list loads and a post renders correctly with all Markdown elements formatted.

**Acceptance Scenarios**:

1. **Given** a visitor opens the blog homepage, **When** the page loads, **Then** they see a list of published posts ordered by date (newest first) with title, date, and summary.
2. **Given** a visitor is on the homepage, **When** they click a post title, **Then** the full post renders with correct Markdown formatting (headings, bold, italic, code blocks, images, links, lists).
3. **Given** a visitor is reading a post, **When** they use the back navigation, **Then** they return to the homepage list.

---

### User Story 2 - SEO & Shareability (Priority: P2)

When someone shares a blog post link on social media or search engines, a rich preview appears with the post title, description, and cover image. Search engines can discover and index all posts.

**Why this priority**: SEO drives organic traffic. Without it, the blog is invisible to search engines and social platforms.

**Independent Test**: Share a post link on a social media debugger tool and verify the Open Graph metadata renders correctly. Run a Lighthouse audit and confirm SEO score is 90+.

**Acceptance Scenarios**:

1. **Given** a search engine crawls the blog, **When** it visits any page, **Then** it finds valid structured data (JSON-LD), canonical URLs, and a sitemap.
2. **Given** a user shares a post on social media, **When** the link is previewed, **Then** the platform displays the post title, description, and cover image (Open Graph / Twitter Card).
3. **Given** a visitor views a post, **When** they inspect the page, **Then** the HTML contains semantic elements (article, header, main, footer) and proper heading hierarchy.

---

### User Story 3 - Responsive Design (Priority: P3)

The blog adapts gracefully to all screen sizes. On mobile, the layout is single-column with readable font size. On tablet, content max-width is constrained. On desktop, the layout uses comfortable reading width with optional sidebar.

**Why this priority**: A significant portion of blog readers use mobile devices. Poor responsive design loses readers.

**Independent Test**: Load the blog at 375px, 768px, and 1280px widths. Verify no horizontal overflow, readable text, and properly scaled images.

**Acceptance Scenarios**:

1. **Given** a visitor opens the blog on a mobile device (375px), **When** they scroll through a post, **Then** text is readable without zooming, images scale down, and there is no horizontal scrollbar.
2. **Given** a visitor opens the blog on a tablet (768px), **When** they view the layout, **Then** content is centered with comfortable margins and images do not overflow.
3. **Given** a visitor opens the blog on desktop (1280px), **When** they view the layout, **Then** content has a max-width reading area and navigation is fully visible.

---

### User Story 4 - Post Metadata & Navigation (Priority: P4)

Each post displays its publication date, estimated reading time, and tags. Visitors can filter posts by tag. An RSS feed is available for subscribers.

**Why this priority**: Metadata and filtering improve content discoverability. RSS serves loyal subscribers.

**Independent Test**: Open a post and verify date, reading time, and tags are displayed. Click a tag and verify only matching posts appear. Access /rss.xml and confirm valid feed.

**Acceptance Scenarios**:

1. **Given** a visitor views a post, **When** they look at the post header, **Then** they see the title, publication date, estimated reading time, and associated tags.
2. **Given** a visitor is on the homepage, **When** they click a tag, **Then** only posts with that tag are displayed.
3. **Given** a subscriber wants to follow the blog, **When** they access the RSS feed URL, **Then** they receive a valid RSS/Atom XML feed with all published posts.

---

### Edge Cases

- What happens when a Markdown file has syntax errors? The system should render what it can and show a warning, not crash.
- What happens when a post references a missing image? A placeholder alt-text should display; the page must not break.
- What happens when there are no posts yet? A friendly empty state message should appear.
- What happens when a tag has zero posts? That tag should not appear in the tag list.
- What happens on extremely slow network connections? The page should still load readable content (text-first approach).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST render Markdown files as formatted HTML blog posts with support for headings, bold, italic, code blocks, images, links, and lists.
- **FR-002**: System MUST display a homepage listing all published posts ordered by publication date (newest first).
- **FR-003**: System MUST generate Open Graph and Twitter Card meta tags for each post (title, description, cover image).
- **FR-004**: System MUST generate a sitemap.xml and robots.txt for search engine discoverability.
- **FR-005**: System MUST include JSON-LD structured data (BlogPosting schema) on each post page.
- **FR-006**: System MUST be fully responsive at mobile (375px), tablet (768px), and desktop (1280px) breakpoints.
- **FR-006a**: System MUST support light and dark modes via a toggle control. The default MUST follow the user's operating system color scheme preference. The user MUST be able to manually override the preference, and the selection MUST persist across sessions.
- **FR-007**: System MUST display estimated reading time for each post, calculated at 200 words per minute based on the Markdown content word count.
- **FR-008**: System MUST support tag-based filtering on the homepage.
- **FR-009**: System MUST generate an RSS/Atom feed at a predictable URL (e.g., /rss.xml).
- **FR-010**: System MUST use semantic HTML elements (article, header, main, footer, nav) for accessibility and SEO.
- **FR-011**: System MUST apply lazy loading to below-the-fold images and priority loading to hero/above-the-fold images.
- **FR-012**: System MUST show an empty state message when no posts exist or when a tag filter returns zero results.

### Key Entities

- **Post**: A blog article with title, publication date, summary/excerpt, cover image, tags, content (Markdown), and estimated reading time. Each post has a unique URL slug derived from its `.md` filename (e.g., `my-first-post.md` → `/posts/my-first-post`).
- **Tag**: A label associated with one or more posts. Used for filtering and categorization.
- **Author**: The blog owner. Single-author blog; author info (name, bio, avatar) appears in the site header and post metadata.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Blog posts load and render readable content in under 2 seconds on a 3G connection.
- **SC-002**: Lighthouse SEO score is 90 or above on all pages.
- **SC-003**: Lighthouse Performance score is 90 or above on the homepage and post pages.
- **SC-004**: Lighthouse Accessibility score is 90 or above on all pages.
- **SC-005**: All posts display correctly at 375px, 768px, and 1280px viewport widths with no horizontal overflow in both light and dark modes.
- **SC-005a**: Dark mode toggle persists user choice across page navigations and browser sessions. Color contrast in dark mode meets WCAG 2.1 AA (4.5:1 for normal text).
- **SC-006**: Social media preview tools (Facebook Debugger, Twitter Card Validator) render correct title, description, and image for every post.
- **SC-007**: Google Search Console can discover and index all post URLs via sitemap.xml within 48 hours of publication.

## Clarifications

### Session 2026-06-30

- Q: How should post URL slugs be determined? → A: Filename-based (e.g., `my-first-post.md` → `/posts/my-first-post`)
- Q: Should the blog support dark mode? → A: Yes, with a toggle that respects system preference and allows manual override
- Q: What words-per-minute rate should be used for reading time? → A: 200 WPM (standard for technical content)

## Assumptions

- This is a single-author personal blog; multi-author support is out of scope for v1.
- Posts are written in Markdown with YAML frontmatter (title, date, tags, summary, coverImage).
- The blog is statically generated at build time; no real-time CMS or admin UI is needed in v1.
- Content is stored in the repository as `.md` files (no external database or headless CMS).
- The blog will be deployed to a static hosting platform (Vercel, Netlify, or similar).
- Images referenced in posts are stored locally in the repository (not external URLs).
- No authentication or commenting system is required in v1.

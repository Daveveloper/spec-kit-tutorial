/**
 * Calculate estimated reading time from Markdown content.
 * Uses 200 words per minute as the standard rate.
 */
export function calculateReadingTime(content: string): number {
  const text = content
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`]+`/g, "")
    .replace(/!\[.*?\]\(.*?\)/g, "")
    .replace(/\[([^\]]*)\]\(.*?\)/g, "$1")
    .replace(/[#*_~>-]/g, " ");

  const words = text
    .split(/\s+/)
    .filter((w) => w.length > 0).length;

  return Math.max(1, Math.ceil(words / 200));
}

/**
 * Format an ISO date string to a human-readable format.
 * Example: "2026-06-30" → "June 30, 2026"
 */
export function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Derive a URL-safe slug from a Markdown filename.
 * Example: "my-first-post.md" → "my-first-post"
 */
export function slugify(filename: string): string {
  return filename
    .replace(/\.md$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

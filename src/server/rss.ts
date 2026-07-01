import RSS from "rss";
import type { Post } from "@/lib/types";

const SITE_URL = process.env.SITE_URL || "http://localhost:3000";

export function generateRSSFeed(posts: Post[]): string {
  const feed = new RSS({
    title: "Blog",
    description: "A personal blog about technology and software development.",
    site_url: SITE_URL,
    feed_url: `${SITE_URL}/rss.xml`,
    language: "en",
    pubDate: posts[0]?.date ? new Date(posts[0].date) : new Date(),
  });

  for (const post of posts) {
    feed.item({
      title: post.title,
      description: post.summary,
      url: `${SITE_URL}/posts/${post.slug}`,
      date: new Date(post.date),
      categories: post.tags,
    });
  }

  return feed.xml({ indent: true });
}

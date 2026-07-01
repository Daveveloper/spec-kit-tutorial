import type { Post, Tag } from "@/lib/types";
import { getAllPosts } from "./posts";

export async function getAllTags(): Promise<Tag[]> {
  const posts = await getAllPosts();
  const tagMap = new Map<string, number>();

  for (const post of posts) {
    for (const tag of post.tags) {
      tagMap.set(tag, (tagMap.get(tag) ?? 0) + 1);
    }
  }

  return Array.from(tagMap.entries())
    .map(([name, postCount]) => ({
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      postCount,
    }))
    .sort((a, b) => b.postCount - a.postCount);
}

export async function getPostsByTag(tag: string): Promise<Post[]> {
  const posts = await getAllPosts();
  return posts.filter((post) =>
    post.tags.some(
      (t) => t.toLowerCase() === tag.toLowerCase(),
    ),
  );
}

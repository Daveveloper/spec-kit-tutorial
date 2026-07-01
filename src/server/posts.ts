import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkRehype from "remark-rehype";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import type { Post } from "@/lib/types";
import { calculateReadingTime, slugify } from "@/lib/utils";

const POSTS_DIR = path.join(process.cwd(), "src", "content", "posts");

async function markdownToHtml(markdown: string): Promise<string> {
  const result = await remark()
    .use(remarkRehype)
    .use(rehypePrettyCode, {
      theme: "github-dark",
    })
    .use(rehypeStringify)
    .process(markdown);

  return result.toString();
}

function parsePostFile(filePath: string): Post {
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);
  const filename = path.basename(filePath);
  const slug = slugify(filename);

  return {
    slug,
    title: data.title,
    date: data.date,
    summary: data.summary,
    coverImage: data.coverImage,
    tags: data.tags ?? [],
    content,
    readingTime: calculateReadingTime(content),
  };
}

export async function getAllPosts(): Promise<Post[]> {
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));

  const posts = files
    .map((file) => parsePostFile(path.join(POSTS_DIR, file)))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts;
}

export async function getPostBySlug(
  slug: string,
): Promise<Post | null> {
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));

  for (const file of files) {
    const post = parsePostFile(path.join(POSTS_DIR, file));
    if (post.slug === slug) {
      return post;
    }
  }

  return null;
}

export async function renderPostContent(
  markdown: string,
): Promise<string> {
  return markdownToHtml(markdown);
}

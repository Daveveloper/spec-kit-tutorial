import { NextResponse } from "next/server";
import { getAllPosts } from "@/server/posts";
import { generateRSSFeed } from "@/server/rss";

export async function GET() {
  const posts = await getAllPosts();
  const rss = generateRSSFeed(posts);

  return new NextResponse(rss, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}

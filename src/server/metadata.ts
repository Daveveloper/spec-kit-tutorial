import type { Post } from "@/lib/types";

interface PostMetadata {
  title: string;
  description: string;
  ogImage: string;
  canonicalUrl: string;
  jsonLd: string;
}

export function generatePostMetadata(
  post: Post,
  baseUrl: string = "https://example.com",
): PostMetadata {
  const title = `${post.title} | Blog`;
  const description = post.summary;
  const canonicalUrl = `${baseUrl}/posts/${post.slug}`;
  const ogImage = `${baseUrl}${post.coverImage}`;

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date,
    description: post.summary,
    image: ogImage,
    url: canonicalUrl,
    author: {
      "@type": "Person",
      name: "Blog Author",
    },
  });

  return {
    title,
    description,
    ogImage,
    canonicalUrl,
    jsonLd,
  };
}

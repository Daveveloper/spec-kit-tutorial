import Link from "next/link";
import type { Tag } from "@/lib/types";

export function TagList({ tags }: { tags: Tag[] }) {
  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Link
          key={tag.slug}
          href={`/tags/${tag.slug}`}
          className="inline-flex h-8 items-center rounded-full bg-zinc-100 px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
        >
          {tag.name}
          <span className="ml-1 text-zinc-400 dark:text-zinc-500">
            ({tag.postCount})
          </span>
        </Link>
      ))}
    </div>
  );
}

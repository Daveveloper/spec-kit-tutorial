import { getAllTags } from "@/server/tags";
import { PostCard } from "@/components/post-card";
import { TagList } from "@/components/tag-list";
import { getAllPosts } from "@/server/posts";

export default async function HomePage() {
  const [posts, tags] = await Promise.all([getAllPosts(), getAllTags()]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      {tags.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Tags
          </h2>
          <TagList tags={tags} />
        </section>
      )}
      <h1 className="mb-8 text-3xl font-bold text-zinc-900 dark:text-zinc-50">
        Posts
      </h1>
      {posts.length === 0 ? (
        <p className="text-zinc-500 dark:text-zinc-400">
          No posts yet. Check back soon!
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}

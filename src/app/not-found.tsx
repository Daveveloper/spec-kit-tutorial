import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 text-center">
      <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">
        Post not found
      </h1>
      <p className="mt-4 text-zinc-500 dark:text-zinc-400">
        The post you&apos;re looking for doesn&apos;t exist or has been removed.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-11 items-center rounded-lg bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        Back to homepage
      </Link>
    </div>
  );
}

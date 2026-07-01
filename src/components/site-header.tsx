import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-xl font-semibold text-zinc-900 dark:text-zinc-50"
        >
          Blog
        </Link>
        <nav className="flex items-center gap-2">
          <Link
            href="/"
            className="flex h-11 items-center rounded-lg px-3 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            Posts
          </Link>
          <Link
            href="/rss.xml"
            className="flex h-11 items-center rounded-lg px-3 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            RSS
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

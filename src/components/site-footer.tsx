export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black">
      <div className="mx-auto max-w-3xl px-4 py-6 text-center text-sm text-zinc-500 dark:text-zinc-400 sm:px-6">
        &copy; {new Date().getFullYear()} Blog. All rights reserved.
      </div>
    </footer>
  );
}

import Header from "@/app/components/Header";
import CategoryFilter from "@/app/components/CategoryFilter";

export default function Home() {
  return (
    <div className="flex flex-col min-h-full bg-zinc-50 dark:bg-zinc-950">
      <Header />

      <main className="mx-auto w-full max-w-6xl px-6 py-10 flex-1">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Browse Hooks
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Community-built hooks you can copy and use in your Claude Code setup.
          </p>
        </div>

        <CategoryFilter />
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-6 text-center text-sm text-zinc-400 dark:text-zinc-600">
        Want to add your hook?{" "}
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
        >
          Open an issue on GitHub
        </a>
      </footer>
    </div>
  );
}

import type { Hook, HookCategory } from "@/lib/hooks-data";

const categoryColors: Record<HookCategory, string> = {
  Security:      "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  Notifications: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Formatting:    "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  Git:           "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  Testing:       "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  Context:       "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  Utilities:     "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
};

const triggerColors: Record<string, string> = {
  PreToolUse:       "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
  PostToolUse:      "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
  UserPromptSubmit: "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
  SessionStart:     "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
  SessionEnd:       "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
};

export default function HookCard({ hook }: { hook: Hook }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 leading-snug">
          {hook.name}
        </h3>
        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryColors[hook.category]}`}
        >
          {hook.category}
        </span>
      </div>

      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed flex-1">
        {hook.description}
      </p>

      <div className="flex items-center justify-between pt-1">
        <span
          className={`rounded-md px-2 py-0.5 text-xs font-mono ${triggerColors[hook.triggerEvent]}`}
        >
          {hook.triggerEvent}
        </span>

        <a
          href={hook.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${hook.name} on GitHub`}
          className="text-zinc-400 hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-50 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.605-3.369-1.34-3.369-1.34-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
          </svg>
        </a>
      </div>
    </div>
  );
}

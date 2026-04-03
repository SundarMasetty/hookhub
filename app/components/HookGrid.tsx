import type { Hook } from "@/lib/hooks-data";
import HookCard from "./HookCard";

export default function HookGrid({ hooks }: { hooks: Hook[] }) {
  if (hooks.length === 0) {
    return (
      <p className="text-zinc-500 dark:text-zinc-400 text-sm py-16 text-center">
        No hooks found in this category.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {hooks.map((hook) => (
        <HookCard key={hook.id} hook={hook} />
      ))}
    </div>
  );
}

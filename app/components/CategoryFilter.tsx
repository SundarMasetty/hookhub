"use client";

import { useState } from "react";
import type { HookCategory } from "@/lib/hooks-data";
import { ALL_CATEGORIES, hooks } from "@/lib/hooks-data";
import HookGrid from "./HookGrid";

export default function CategoryFilter() {
  const [active, setActive] = useState<HookCategory | "All">("All");
  const [query, setQuery] = useState("");

  const normalized = query.trim().toLowerCase();

  const filtered = hooks.filter((h) => {
    const matchesCategory = active === "All" || h.category === active;
    const matchesSearch =
      normalized === "" ||
      h.name.toLowerCase().includes(normalized) ||
      h.description.toLowerCase().includes(normalized) ||
      h.category.toLowerCase().includes(normalized);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        {/* Search box */}
        <div className="relative flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="absolute left-3 text-zinc-400 dark:text-zinc-500 pointer-events-none"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            placeholder="Search hooks…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full sm:w-52 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 pl-9 pr-4 py-1.5 text-sm text-zinc-900 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-50 transition"
          />
        </div>

        {/* Divider */}
        <div className="hidden sm:block h-5 w-px bg-zinc-200 dark:bg-zinc-700" />

        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActive("All")}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              active === "All"
                ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
            }`}
          >
            All
            <span className="ml-1.5 text-xs opacity-60">{hooks.length}</span>
          </button>

          {ALL_CATEGORIES.map((cat) => {
            const count = hooks.filter((h) => h.category === cat).length;
            if (count === 0) return null;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active === cat
                    ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                }`}
              >
                {cat}
                <span className="ml-1.5 text-xs opacity-60">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <HookGrid hooks={filtered} />
    </div>
  );
}

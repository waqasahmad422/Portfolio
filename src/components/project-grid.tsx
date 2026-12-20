"use client";

import { useState } from "react";
import { categories, type Project } from "@/data/site";

/** Filter buttons + grid. Cards are rendered on the server and passed in. */
export function ProjectGrid({ projects, cards }: { projects: Project[]; cards: React.ReactNode[] }) {
  const [filter, setFilter] = useState<(typeof categories)[number]["id"]>("all");

  return (
    <>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {categories.map((c) => {
          const count = c.id === "all" ? projects.length : projects.filter((p) => p.category === c.id).length;
          const on = filter === c.id;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(c.id)}
              className={`min-h-11 rounded-full border px-5 text-[0.95rem] font-semibold transition-colors ${
                on ? "border-brand bg-brand text-on-brand" : "border-line bg-surface text-ink hover:border-brand hover:text-brand"
              }`}
            >
              {c.label} <span className={on ? "opacity-80" : "text-muted"}>({count})</span>
            </button>
          );
        })}
      </div>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) =>
          filter === "all" || p.category === filter ? (
            <li key={p.slug} className="motion-safe:animate-rise">
              {cards[i]}
            </li>
          ) : null,
        )}
      </ul>
      <p role="status" className="sr-only">
        {filter === "all" ? `Showing all ${projects.length} projects` : `Showing ${projects.filter((p) => p.category === filter).length} ${filter} projects`}
      </p>
    </>
  );
}

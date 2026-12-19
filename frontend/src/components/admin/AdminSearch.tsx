"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Search } from "lucide-react";
import { allAdminNavItems } from "@/config/adminNav";

/** Searches admin sections by name. Unbuilt sections are listed but not linked. */
export function AdminSearch() {
  const [query, setQuery] = useState("");
  const listId = useId();
  const term = query.trim().toLowerCase();
  const results = term ? allAdminNavItems.filter((i) => i.label.toLowerCase().includes(term)) : [];

  return (
    <div className="relative w-full max-w-sm">
      <label htmlFor={`${listId}-input`} className="sr-only">
        Search admin sections
      </label>
      <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        id={`${listId}-input`}
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && setQuery("")}
        placeholder="Search sections"
        autoComplete="off"
        aria-controls={listId}
        className="block w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-ink placeholder:text-slate-400 focus:border-brand-500"
      />
      {term ? (
        <ul id={listId} className="absolute z-30 mt-1 w-full overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-card-hover">
          {results.length === 0 ? (
            <li className="px-3 py-2 text-sm text-ink-soft">No matching section.</li>
          ) : (
            results.map((item) => (
              <li key={item.id}>
                {item.ready ? (
                  <Link href={item.href} onClick={() => setQuery("")} className="flex items-center gap-2 px-3 py-2 text-sm text-ink hover:bg-slate-50">
                    <item.icon aria-hidden="true" className="h-4 w-4 text-brand-600" />
                    {item.label}
                  </Link>
                ) : (
                  <span className="flex items-center justify-between gap-2 px-3 py-2 text-sm text-slate-400">
                    <span>{item.label}</span>
                    <span className="text-xs">{item.milestone}</span>
                  </span>
                )}
              </li>
            ))
          )}
        </ul>
      ) : null}
    </div>
  );
}

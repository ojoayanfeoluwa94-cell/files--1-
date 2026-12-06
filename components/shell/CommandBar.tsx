"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { usePaypulse } from "@/lib/level-context";
import { MOCK_SEARCH_ENTRIES } from "@/lib/mock";

export function CommandBar() {
  const router = useRouter();
  const { commandBarOpen, setCommandBarOpen, setQuickAction } = usePaypulse();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MOCK_SEARCH_ENTRIES;
    return MOCK_SEARCH_ENTRIES.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.subtitle.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q)
    );
  }, [query]);

  if (!commandBarOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Universal search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/45 backdrop-blur-xs p-4 pt-16 sm:pt-24"
      onClick={() => setCommandBarOpen(false)}
    >
      <div
        className="w-full max-w-lg rounded-[24px] bg-white shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100">
          <Search className="h-4 w-4 text-[var(--pp-text-muted)] shrink-0" />
          <label htmlFor="pp-command-search" className="sr-only">
            Search transactions, pages, or quick actions
          </label>
          <input
            id="pp-command-search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search transactions, analytics, or actions..."
            className="flex-1 bg-transparent text-sm text-[var(--pp-text)] placeholder:text-slate-400 focus:outline-none min-h-[36px]"
          />
          <button
            type="button"
            onClick={() => setCommandBarOpen(false)}
            aria-label="Close search"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--pp-text-muted)] hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[340px] overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="p-6 text-center text-sm text-[var(--pp-text-muted)]">
              No matching pages, transactions, or actions.
            </p>
          ) : (
            <ul className="flex flex-col gap-1">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setCommandBarOpen(false);
                      setQuery("");
                      if (item.href) {
                        router.push(item.href);
                      } else if (item.actionId && item.actionId !== "rooms") {
                        setQuickAction(item.actionId);
                      }
                    }}
                    className="w-full flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left hover:bg-[var(--pp-cloud-ui)] transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--pp-text)] truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-[var(--pp-text-muted)] truncate">
                        {item.subtitle}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-[var(--pp-text-muted)]">
                        {item.category}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

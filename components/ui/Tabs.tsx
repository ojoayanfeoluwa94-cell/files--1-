"use client";

import React from "react";

export interface TabOption<T extends string> {
  id: T;
  label: string;
}

export interface TabsProps<T extends string> {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  variant?: "coral" | "neutral";
  ariaLabel?: string;
  className?: string;
}

/**
 * Segmented pill tabs.
 * The "coral" variant matches ui-reference.jpg: warm coral pill track (#FF6C62)
 * with a royal blue (#2563EB) active pill and crisp white text.
 */
export function Tabs<T extends string>({
  options,
  value,
  onChange,
  variant = "coral",
  ariaLabel = "View tabs",
  className = "",
}: TabsProps<T>) {
  const isCoral = variant === "coral";

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={[
        "grid grid-flow-col auto-cols-fr items-center rounded-full p-1",
        isCoral
          ? "bg-[var(--pp-coral-ui)] shadow-sm"
          : "bg-white border border-slate-200/80 shadow-sm",
        className,
      ].join(" ")}
    >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(opt.id)}
            className={[
              "min-h-[40px] rounded-full px-3 text-sm font-medium transition-all cursor-pointer whitespace-nowrap",
              active
                ? "bg-[var(--pp-blue)] text-white shadow-sm"
                : isCoral
                  ? "text-white hover:bg-white/15"
                  : "text-[var(--pp-text-muted)] hover:text-[var(--pp-text)]",
            ].join(" ")}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

"use client";

import React from "react";
import { ArrowLeftRight, MoreHorizontal, Plus, Send } from "lucide-react";
import { QuickActionKind } from "@/lib/level-context";

export interface QuickActionGridProps {
  onSelect: (kind: Exclude<QuickActionKind, null>) => void;
}

const ACTIONS: Array<{
  id: Exclude<QuickActionKind, null>;
  label: string;
  bg: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "add-money",
    label: "Add Money",
    bg: "var(--pp-tint-blue)",
    icon: Plus,
  },
  {
    id: "send",
    label: "Send",
    bg: "var(--pp-tint-slate)",
    icon: Send,
  },
  {
    id: "convert",
    label: "Convert",
    bg: "var(--pp-tint-rose)",
    icon: ArrowLeftRight,
  },
  {
    id: "more",
    label: "More",
    bg: "var(--pp-coral-ui)",
    icon: MoreHorizontal,
  },
];

export function QuickActionGrid({ onSelect }: QuickActionGridProps) {
  return (
    <div className="grid grid-cols-4 gap-3" role="group" aria-label="Quick actions">
      {ACTIONS.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className="group flex flex-col items-center gap-2 text-center cursor-pointer focus-visible:outline-none"
          >
            <span
              style={{ backgroundColor: item.bg }}
              className="flex h-16 w-full max-w-[74px] items-center justify-center rounded-[18px] text-[var(--pp-navy)] shadow-xs transition-transform group-hover:-translate-y-0.5 group-active:scale-95 group-focus-visible:ring-2 group-focus-visible:ring-[var(--pp-blue)] group-focus-visible:ring-offset-2"
            >
              <Icon className="h-5 w-5 stroke-[2]" />
            </span>
            <span className="text-xs font-medium text-[var(--pp-text)] leading-tight">
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

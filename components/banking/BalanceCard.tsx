"use client";

import React from "react";
import Link from "next/link";
import { BarChart2, Eye, EyeOff, Info } from "lucide-react";
import { splitCurrencyParts } from "@/lib/config";

export interface BalanceCardProps {
  balance: number;
  monthChangePercent: number;
  hidden: boolean;
  onToggleHidden: () => void;
  analyticsHref?: string;
}

export function BalanceCard({
  balance,
  monthChangePercent,
  hidden,
  onToggleHidden,
  analyticsHref = "/analytics",
}: BalanceCardProps) {
  const parts = splitCurrencyParts(balance);
  const sign = monthChangePercent >= 0 ? "+" : "";

  return (
    <section
      aria-label="Total balance summary"
      style={{ background: "var(--pp-balance-gradient)" }}
      className="relative overflow-hidden rounded-[24px] p-5 sm:p-6 text-white shadow-[0_14px_30px_rgba(12,39,156,0.28)]"
    >
      {/* Subtle geometric P-mark glow in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -bottom-10 w-44 h-44 rounded-full bg-white/[0.06] blur-xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 -top-8 w-24 h-24 rounded-full bg-[#2DD4A8]/10 blur-lg"
      />

      {/* Top row: label + eye toggle + analytics shortcut */}
      <div className="relative flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-white/90"
          >
            <Info className="h-3 w-3" />
          </span>
          <span className="text-sm font-normal text-white/90">Total Balance</span>
          <button
            type="button"
            onClick={onToggleHidden}
            aria-label={hidden ? "Show balance" : "Hide balance"}
            aria-pressed={hidden}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            {hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <Link
          href={analyticsHref}
          aria-label="Open analytics"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25 transition-colors"
        >
          <BarChart2 className="h-4 w-4" />
        </Link>
      </div>

      {/* Bottom row: balance figure + monthly delta pill */}
      <div className="relative mt-4 flex items-end justify-between gap-3 flex-wrap">
        <div className="tabular-nums tracking-tight leading-none">
          {hidden ? (
            <span className="text-[32px] sm:text-[36px] font-semibold">
              {parts.symbol}••,•••<span className="text-xl sm:text-2xl opacity-80">.••</span>
            </span>
          ) : (
            <span className="text-[32px] sm:text-[36px] font-semibold">
              {parts.symbol}
              {parts.whole}
              <span className="text-xl sm:text-2xl font-medium text-white/90">
                {parts.fraction}
              </span>
            </span>
          )}
        </div>

        <div className="flex flex-col items-end gap-1">
          <span className="inline-flex items-center rounded-full bg-white/18 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-xs">
            {sign} {Math.abs(monthChangePercent).toFixed(1)}%
          </span>
          <span className="text-[11px] text-white/75">vs last month</span>
        </div>
      </div>
    </section>
  );
}

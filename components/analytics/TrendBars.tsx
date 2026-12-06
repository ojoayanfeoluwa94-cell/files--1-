"use client";

import React, { useEffect, useState } from "react";
import { formatCurrency } from "@/lib/config";
import { TrendBarPoint } from "@/lib/types";

export interface TrendBarsProps {
  points: TrendBarPoint[];
  defaultActiveMonth: string;
}

function formatAxisTick(value: number): string {
  if (value === 0) return "0";
  if (value >= 1000) {
    const k = value / 1000;
    return Number.isInteger(k) ? `${k}K` : `${k.toFixed(1)}K`;
  }
  return String(Math.round(value));
}

export function TrendBars({ points, defaultActiveMonth }: TrendBarsProps) {
  const [selectedMonth, setSelectedMonth] = useState<string>(defaultActiveMonth);

  useEffect(() => {
    setSelectedMonth(defaultActiveMonth);
  }, [defaultActiveMonth]);

  const maxData = Math.max(...points.map((p) => p.amount), 100);
  // Choose clean upper bound (1500 when max <= 1200 to match 0 / 500 / 1K / 1.5K in ui-reference.jpg)
  const axisMax =
    maxData <= 1200
      ? 1500
      : Math.ceil((maxData * 1.2) / 500) * 500;

  const ticks = [axisMax, (axisMax * 2) / 3, axisMax / 3, 0];

  return (
    <div className="relative pt-8 pb-1">
      <div className="flex items-end gap-2">
        {/* Bars area */}
        <div className="relative flex-1 grid grid-cols-6 gap-2 sm:gap-3 items-end h-[126px] border-b border-slate-200/80 pb-0">
          {/* Subtle horizontal guide lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex flex-col justify-between"
          >
            {ticks.map((t) => (
              <div key={t} className="w-full border-t border-dashed border-slate-200/70" />
            ))}
          </div>

          {points.map((pt) => {
            const heightPct = Math.max(12, Math.min(96, Math.round((pt.amount / axisMax) * 100)));
            const isActive = pt.month === selectedMonth;
            const bg =
              pt.barType === "coral"
                ? "var(--pp-coral-ui)"
                : "var(--pp-blue)";

            return (
              <div
                key={pt.month}
                className="relative z-10 flex flex-col items-center justify-end h-full"
              >
                {/* Floating value pill matching ui-reference.jpg */}
                {isActive && (
                  <div
                    role="status"
                    className="absolute -top-8 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap rounded-full bg-[var(--pp-blue)] px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-md tabular-nums"
                  >
                    {formatCurrency(pt.amount)}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedMonth(pt.month)}
                  aria-label={`${pt.month}: ${formatCurrency(pt.amount)}`}
                  aria-pressed={isActive}
                  style={{
                    height: `${heightPct}%`,
                    backgroundColor: bg,
                  }}
                  className={[
                    "relative w-full max-w-[32px] rounded-t-[10px] transition-all cursor-pointer",
                    isActive ? "ring-2 ring-[var(--pp-blue)]/25 shadow-sm" : "opacity-90 hover:opacity-100",
                  ].join(" ")}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-white ring-2 ring-[var(--pp-blue)]"
                    />
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Right-side Y-axis ticks matching ui-reference.jpg */}
        <div
          aria-hidden="true"
          className="flex flex-col justify-between h-[126px] text-[10px] font-medium text-[var(--pp-text-muted)] tabular-nums text-right min-w-[30px]"
        >
          {ticks.map((t) => (
            <span key={t} className="leading-none">
              {formatAxisTick(t)}
            </span>
          ))}
        </div>
      </div>

      {/* X-axis month labels */}
      <div className="flex items-center gap-2 mt-2">
        <div className="flex-1 grid grid-cols-6 gap-2 sm:gap-3 text-center">
          {points.map((pt) => {
            const isActive = pt.month === selectedMonth;
            return (
              <span
                key={pt.month}
                className={[
                  "text-[11px]",
                  isActive
                    ? "font-semibold text-[var(--pp-text)]"
                    : "text-[var(--pp-text-muted)]",
                ].join(" ")}
              >
                {pt.month}
              </span>
            );
          })}
        </div>
        <div className="min-w-[30px]" aria-hidden="true" />
      </div>
    </div>
  );
}

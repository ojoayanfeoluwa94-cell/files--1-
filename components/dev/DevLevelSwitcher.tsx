"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, Lock, SlidersHorizontal, Unlock } from "lucide-react";
import { formatDepositThreshold } from "@/lib/config";
import { LEVELS } from "@/lib/levels";
import { usePaypulse } from "@/lib/level-context";
import { Badge } from "@/components/ui/Badge";

export interface DevLevelSwitcherProps {
  className?: string;
}

/**
 * Dev-only floating level switcher panel so the owner can preview every one
 * of the 7 levels (Creditor through Investor) and verify room access rules.
 */
export function DevLevelSwitcher({ className = "" }: DevLevelSwitcherProps) {
  const { levelId, setLevelId, level, showToast } = usePaypulse();
  const [open, setOpen] = useState(false);

  return (
    <aside
      aria-label="Developer level preview switcher"
      className={[
        "fixed bottom-[78px] lg:bottom-4 right-3 sm:right-5 z-40",
        className,
      ].join(" ")}
    >
      {open ? (
        <div className="w-[310px] sm:w-[340px] rounded-[22px] bg-[var(--pp-navy)] text-white shadow-2xl border border-white/10 p-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[var(--pp-mint)]" />
              <span className="text-xs font-semibold tracking-tight">
                Dev level switcher
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Collapse level switcher"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/10 text-white/80 cursor-pointer"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-2.5 text-[11px] text-slate-300 leading-relaxed">
            Preview any tier to test progress, badges, and room guards. Only{" "}
            <strong className="text-white">Investor (10M+)</strong> is confirmed;
            intermediate thresholds are <code className="text-[var(--pp-mint)]">TODO(owner)</code>.
          </p>

          <div className="mt-3 flex flex-col gap-1.5 max-h-[270px] overflow-y-auto pr-0.5">
            {LEVELS.map((item) => {
              const active = item.id === levelId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setLevelId(item.id);
                    showToast(`Previewing ${item.name} level`);
                  }}
                  aria-pressed={active}
                  className={[
                    "w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors cursor-pointer",
                    active
                      ? "bg-[var(--pp-blue)] text-white"
                      : "bg-white/5 hover:bg-white/10 text-slate-200",
                  ].join(" ")}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Badge levelId={item.id} showVerified={item.verifiedEligible} />
                    <span className="text-[11px] text-white/80 tabular-nums truncate">
                      {formatDepositThreshold(item.minDeposit)}+
                      {!item.thresholdConfirmed ? " · TODO" : ""}
                    </span>
                  </div>
                  <span className="shrink-0 text-[11px] flex items-center gap-1">
                    {item.canAccessInvestorRoom ? (
                      <>
                        <Unlock className="h-3 w-3 text-[var(--pp-mint)]" />
                        <span>Investor</span>
                      </>
                    ) : (
                      <>
                        <Lock className="h-3 w-3 text-slate-400" />
                        <span>Community</span>
                      </>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={false}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--pp-navy)] text-white pl-3 pr-3.5 min-h-[44px] shadow-xl border border-white/15 hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--pp-mint)]" />
          <span className="text-xs font-medium">Dev:</span>
          <Badge levelId={level.id} showVerified={level.verifiedEligible} />
          <ChevronUp className="h-3.5 w-3.5 text-slate-300" />
        </button>
      )}
    </aside>
  );
}

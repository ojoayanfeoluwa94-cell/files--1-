"use client";

import React from "react";
import { Lock, Sparkles, Unlock } from "lucide-react";
import { formatCurrency, formatDepositThreshold } from "@/lib/config";
import { usePaypulse } from "@/lib/level-context";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export interface LevelProgressProps {
  compact?: boolean;
  onOpenRooms?: () => void;
}

export function LevelProgress({ compact = false, onOpenRooms }: LevelProgressProps) {
  const { level, depositAmount, progress, balanceHidden } = usePaypulse();
  const next = progress.next;

  return (
    <Card padding={compact ? "sm" : "md"} className="relative overflow-hidden">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[var(--pp-text-muted)]">
              Current level
            </span>
            <Badge levelId={level.id} showVerified={level.verifiedEligible} />
          </div>
          <p className="text-sm font-medium text-[var(--pp-text)] mt-0.5">
            {level.summary}
          </p>
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-[var(--pp-cloud-ui)] px-3 py-1.5 text-xs font-medium text-[var(--pp-navy)]">
          {level.canAccessInvestorRoom ? (
            <>
              <Unlock className="h-3.5 w-3.5 text-[var(--pp-blue)]" />
              <span>Investor Room open</span>
            </>
          ) : (
            <>
              <Lock className="h-3.5 w-3.5 text-[var(--pp-text-muted)]" />
              <span>Community Room</span>
            </>
          )}
        </div>
      </div>

      {/* Progress bar to next tier */}
      <div className="mt-4">
        <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
          <span className="font-medium text-[var(--pp-text)]">
            {next ? (
              <>
                Progress to <span className="font-semibold">{next.name}</span>
                {!next.thresholdConfirmed && (
                  <span className="ml-1 text-[11px] text-[var(--pp-text-muted)]">
                    (placeholder threshold)
                  </span>
                )}
              </>
            ) : (
              "Top tier reached — Investor (10M+)"
            )}
          </span>
          <span className="font-semibold text-[var(--pp-blue)] tabular-nums">
            {progress.percent}%
          </span>
        </div>

        <div
          role="progressbar"
          aria-valuenow={progress.percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Deposit progress to next level"
          className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
        >
          <div
            style={{ width: `${progress.percent}%` }}
            className="h-full rounded-full bg-gradient-to-r from-[var(--pp-blue)] to-[var(--pp-mint)] transition-all duration-500"
          />
        </div>

        <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[var(--pp-text-muted)] flex-wrap">
          <span>
            Deposits:{" "}
            <strong className="text-[var(--pp-text)] font-medium tabular-nums">
              {balanceHidden ? "••••••" : formatCurrency(depositAmount, { decimals: 0 })}
            </strong>
          </span>
          {next ? (
            <span>
              {balanceHidden
                ? "Add deposits to advance"
                : `${formatDepositThreshold(progress.remaining)} left to unlock ${next.perks[0]}`}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[var(--pp-navy)] font-medium">
              <Sparkles className="h-3.5 w-3.5 text-[var(--pp-mint)]" />
              All room privileges unlocked
            </span>
          )}
        </div>
      </div>

      {!compact && (
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3 flex-wrap">
          <p className="text-xs text-[var(--pp-text-muted)]">
            {level.communityMode === "readonly"
              ? "You can read the Community Room and join the Investor Room."
              : "Post pitches in the Community Room. Reach Elite to unlock the Investor Room."}
          </p>
          {onOpenRooms && (
            <button
              type="button"
              onClick={onOpenRooms}
              className="text-xs font-semibold text-[var(--pp-blue)] hover:underline cursor-pointer"
            >
              Preview room access →
            </button>
          )}
        </div>
      )}
    </Card>
  );
}

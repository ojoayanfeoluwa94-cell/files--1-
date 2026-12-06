import React from "react";
import { Lock } from "lucide-react";
import { formatDepositThreshold } from "@/lib/config";
import { getLevelById } from "@/lib/levels";
import { LevelId } from "@/lib/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export interface RoomLockedStateProps {
  currentLevelId: LevelId;
  depositAmount: number;
  onAddMoneyClick?: () => void;
}

export function RoomLockedState({
  currentLevelId,
  depositAmount,
  onAddMoneyClick,
}: RoomLockedStateProps) {
  const elite = getLevelById("elite");
  const investor = getLevelById("investor");
  const remainingToElite = Math.max(0, elite.minDeposit - depositAmount);

  return (
    <Card className="border-slate-200/80 bg-gradient-to-br from-white to-[#F4F7FE]">
      <div className="flex flex-col items-start gap-3">
        <div className="flex items-center justify-between w-full gap-2">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--pp-navy)] text-[var(--pp-mint)]">
            <Lock className="h-5 w-5" />
          </span>
          <Badge levelId={currentLevelId} />
        </div>

        <div>
          <h3 className="text-base font-semibold text-[var(--pp-text)]">
            Investor Room is locked at {getLevelById(currentLevelId).name}
          </h3>
          <p className="text-sm text-[var(--pp-text-muted)] mt-1">
            Creditor through Achiever members cannot view Investor Room posts or its member list.
            Keep growing your deposits to reach <strong className="text-[var(--pp-text)]">Elite</strong>{" "}
            ({formatDepositThreshold(elite.minDeposit)} placeholder) or{" "}
            <strong className="text-[var(--pp-text)]">Investor</strong>{" "}
            ({formatDepositThreshold(investor.minDeposit)}+ confirmed).
          </p>
        </div>

        <div className="w-full rounded-2xl bg-white border border-slate-100 p-3 text-xs text-[var(--pp-text-muted)] flex items-center justify-between gap-2">
          <span>Remaining to Elite (placeholder):</span>
          <span className="font-semibold text-[var(--pp-text)] tabular-nums">
            {formatDepositThreshold(remainingToElite)}
          </span>
        </div>

        {onAddMoneyClick && (
          <Button variant="primary" size="md" onClick={onAddMoneyClick}>
            Add money to grow your level
          </Button>
        )}
      </div>
    </Card>
  );
}

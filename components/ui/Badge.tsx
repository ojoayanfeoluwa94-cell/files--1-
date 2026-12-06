import React from "react";
import { ShieldCheck } from "lucide-react";
import { getLevelById } from "@/lib/levels";
import { LevelId } from "@/lib/types";

export interface BadgeProps {
  levelId: LevelId;
  showVerified?: boolean;
  size?: "sm" | "md";
  className?: string;
}

export function Badge({
  levelId,
  showVerified = false,
  size = "sm",
  className = "",
}: BadgeProps) {
  const level = getLevelById(levelId);
  const pad = size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm";

  return (
    <span
      style={{
        backgroundColor: level.badgeBg,
        color: level.badgeText,
      }}
      className={[
        "inline-flex items-center gap-1.5 rounded-full font-semibold tracking-tight whitespace-nowrap",
        pad,
        className,
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className="w-2 h-2 rounded-full shrink-0"
        style={{ backgroundColor: level.color }}
      />
      <span>{level.name}</span>
      {showVerified && level.verifiedEligible && (
        <ShieldCheck
          className="w-3.5 h-3.5 shrink-0"
          aria-label="Verified member"
        />
      )}
    </span>
  );
}

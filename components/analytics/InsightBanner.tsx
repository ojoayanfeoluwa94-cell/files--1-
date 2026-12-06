import React from "react";
import { ChevronRight } from "lucide-react";

export interface InsightBannerProps {
  title: string;
  body: string;
  onClick?: () => void;
}

export function InsightBanner({ title, body, onClick }: InsightBannerProps) {
  const Tag = onClick ? "button" : "div";

  return (
    <Tag
      {...(onClick ? { type: "button" as const, onClick } : {})}
      style={{ background: "var(--pp-insight-gradient)" }}
      className={[
        "w-full rounded-[20px] p-3.5 flex items-center justify-between gap-3 text-left border border-[#C7D7FE]/70",
        onClick ? "cursor-pointer hover:brightness-[0.99] transition-all" : "",
      ].join(" ")}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="h-11 w-11 shrink-0 rounded-[14px] overflow-hidden bg-[var(--pp-blue)] shadow-xs">
          <img
            src="/brand/logo-mark.png"
            alt="PayPulse mark"
            className="h-full w-full object-cover scale-110"
          />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[var(--pp-text)] leading-snug">
            {title}
          </p>
          <p className="text-xs text-[var(--pp-text-muted)] leading-snug mt-0.5">
            {body}
          </p>
        </div>
      </div>

      <ChevronRight className="h-4 w-4 shrink-0 text-[var(--pp-text-muted)]" />
    </Tag>
  );
}

import React from "react";

export interface PulseLoaderProps {
  label?: string;
  size?: "sm" | "md";
}

export function PulseLoader({ label = "Loading PayPulse", size = "md" }: PulseLoaderProps) {
  const dim = size === "sm" ? "w-10 h-10" : "w-14 h-14";

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-6" role="status">
      <div
        className={[
          dim,
          "rounded-2xl overflow-hidden bg-[var(--pp-blue)] shadow-[var(--pp-shadow-float)] flex items-center justify-center animate-pulse",
        ].join(" ")}
      >
        <img
          src="/brand/logo-mark.png"
          alt="PayPulse logo mark"
          className="w-full h-full object-cover scale-110"
        />
      </div>
      <span className="text-xs font-medium text-[var(--pp-text-muted)]">{label}</span>
    </div>
  );
}

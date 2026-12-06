import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: "none" | "sm" | "md" | "lg";
}

const PAD_MAP = {
  none: "",
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

export function Card({
  padding = "md",
  className = "",
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={[
        "rounded-[24px] bg-white shadow-[var(--pp-shadow-card)] border border-slate-100/80",
        PAD_MAP[padding],
        className,
      ].join(" ")}
      {...rest}
    >
      {children}
    </div>
  );
}

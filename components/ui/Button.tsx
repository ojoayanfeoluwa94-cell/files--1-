import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "coral" | "mint" | "white";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[var(--pp-blue)] text-white hover:bg-[var(--pp-blue-deep)] shadow-sm",
  secondary:
    "bg-white text-[var(--pp-text)] border border-slate-200 hover:bg-slate-50",
  ghost:
    "bg-transparent text-[var(--pp-text)] hover:bg-slate-100",
  coral:
    "bg-[var(--pp-coral-ui)] text-[var(--pp-navy)] hover:brightness-95 font-semibold",
  mint:
    "bg-[var(--pp-mint)] text-[var(--pp-navy)] hover:brightness-95 font-semibold",
  white:
    "bg-white text-[var(--pp-navy)] hover:bg-slate-50 shadow-sm font-semibold",
};

const SIZE_CLASSES: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "min-h-[36px] px-3.5 text-xs",
  md: "min-h-[44px] px-5 text-sm",
  lg: "min-h-[52px] px-6 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth ? "w-full" : "",
        className,
      ].join(" ")}
      {...rest}
    >
      {children}
    </button>
  );
}

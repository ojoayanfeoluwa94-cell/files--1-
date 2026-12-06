import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leftAdornment?: React.ReactNode;
}

export function Input({
  label,
  hint,
  error,
  leftAdornment,
  id,
  className = "",
  ...rest
}: InputProps) {
  const inputId = id ?? rest.name ?? label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-[var(--pp-text)]">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftAdornment && (
          <span className="absolute left-3.5 text-slate-400 pointer-events-none flex items-center">
            {leftAdornment}
          </span>
        )}
        <input
          id={inputId}
          className={[
            "w-full min-h-[44px] rounded-[14px] border bg-white px-3.5 text-sm text-[var(--pp-text)] placeholder:text-slate-400 transition-colors",
            error
              ? "border-[var(--pp-danger)] focus:border-[var(--pp-danger)]"
              : "border-slate-200 focus:border-[var(--pp-blue)]",
            leftAdornment ? "pl-10" : "",
            className,
          ].join(" ")}
          {...rest}
        />
      </div>
      {error ? (
        <p className="text-xs text-[var(--pp-danger)]">{error}</p>
      ) : hint ? (
        <p className="text-xs text-[var(--pp-text-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

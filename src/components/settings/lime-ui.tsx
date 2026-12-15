import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

// Form pieces in the acid-lime theme (the shadcn ones use the plum app theme)

export const limeInput =
  "h-12 w-full rounded-2xl border border-land-border bg-land-elevated px-4 text-land-text outline-none transition-colors placeholder:text-land-muted/60 focus:border-land-lime focus:ring-2 focus:ring-land-lime/25 aria-[invalid=true]:border-land-danger";

/** Label + control + hint/error, wired for screen readers like `FormField` */
export function LimeField({
  id,
  label,
  hint,
  error,
  className,
  children,
}: {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={id} className="block text-sm font-medium text-land-text">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs text-land-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-land-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

const VARIANTS = {
  lime: "l-btn-shine bg-land-lime text-land-on-lime hover:bg-land-lime-hover",
  outline: "border border-land-border text-land-text hover:border-land-text",
  danger: "text-land-danger hover:bg-land-danger/10",
};

export function LimeButton({
  variant = "lime",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof VARIANTS }) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
        VARIANTS[variant],
        className,
      )}
    />
  );
}

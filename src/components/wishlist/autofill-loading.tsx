import { LoaderCircle } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Spinner inside the link field while its page is being read */
export function LinkLoading({
  loading,
  children,
}: {
  loading: boolean;
  children: ReactNode;
}) {
  return (
    <div className={cn("relative", loading && "[&>input]:pr-9")}>
      {children}
      {loading ? (
        <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-land-accent">
          <LoaderCircle className="size-4 animate-spin" aria-hidden />
        </span>
      ) : null}
    </div>
  );
}

/**
 * A pulsing bar in a field that's about to be filled in. Only shows while the input is
 * empty (its placeholder is showing), and typing still works.
 */
export function FieldLoading({
  loading,
  className,
  children,
}: {
  loading: boolean;
  /** Width of the bar */
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("group relative", loading && "[&>input]:placeholder:opacity-0")}>
      {children}
      {loading ? (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-1/2 left-2.5 hidden h-3 -translate-y-1/2 animate-pulse rounded-full bg-land-muted/50 group-has-placeholder-shown:block",
            className,
          )}
        />
      ) : null}
    </div>
  );
}

/** The line under the link field: what's happening, or what to do next */
export function LinkHint({
  loading,
  message,
  fallback,
}: {
  loading: boolean;
  message: string;
  fallback: string;
}) {
  return (
    <span role="status" className={cn(loading && "font-medium text-land-accent")}>
      {message || fallback}
    </span>
  );
}

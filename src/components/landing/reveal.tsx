"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Marks the element with `data-shown` the first time it scrolls into view. The CSS
 * class decides what that means: `l-reveal` (default) fades and lifts it in;
 * `l-statement` and `l-bar` animate their children instead.
 */
export function Reveal({
  children,
  className,
  base = "l-reveal",
  delay = 0,
  style,
}: {
  children: ReactNode;
  className?: string;
  base?: string;
  /** milliseconds */
  delay?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          element.setAttribute("data-shown", "");
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(base, className)}
      style={{ "--d": `${delay}ms`, ...style } as CSSProperties}
    >
      {children}
    </div>
  );
}

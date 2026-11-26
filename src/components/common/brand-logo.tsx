import Link from "next/link";

import { cn } from "@/lib/utils";

export function BrandLogo({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href="/dashboard"
      aria-label="Wisho home"
      className={cn(
        "inline-flex items-baseline gap-1 font-brand text-burgundy transition-opacity hover:opacity-80",
        className,
      )}
    >
      <span className="text-[1.9rem] leading-none font-semibold tracking-tight">
        {compact ? "W" : "Wisho"}
      </span>
      <span aria-hidden className="size-1.5 rounded-full bg-gold" />
    </Link>
  );
}

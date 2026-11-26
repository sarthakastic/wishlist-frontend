import { Sparkles } from "lucide-react";
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** Marks UI whose data the backend doesn't support yet. */
export function ComingSoonBadge({ className }: { className?: string }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "border-gold/60 bg-gold/10 text-[0.65rem] font-medium tracking-wide text-warning-fg uppercase",
        className,
      )}
    >
      Coming soon
    </Badge>
  );
}

export function ComingSoonNote({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-start gap-2 rounded-xl bg-warning-bg px-3.5 py-2.5 text-xs leading-relaxed text-warning-fg">
      <Sparkles className="mt-0.5 size-3.5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

import type { LucideIcon } from "lucide-react";

import { ComingSoonBadge } from "@/components/common/coming-soon";
import { Skeleton } from "@/components/ui/skeleton";

export function StatsCard({
  label,
  value,
  icon: Icon,
  hint,
  loading = false,
  comingSoon = false,
}: {
  label: string;
  value?: string | number;
  icon: LucideIcon;
  hint?: string;
  loading?: boolean;
  comingSoon?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-card p-5 shadow-soft ring-1 ring-border">
      <div className="flex items-center justify-between">
        <span className="grid size-10 place-items-center rounded-full bg-blush text-burgundy">
          <Icon className="size-[1.1rem]" strokeWidth={1.6} />
        </span>
        {comingSoon ? <ComingSoonBadge /> : null}
      </div>
      <div className="space-y-1">
        {loading ? (
          <Skeleton className="h-9 w-14 bg-blush/70" />
        ) : (
          <p className="font-heading text-[2rem] leading-none text-plum tabular-nums">
            {comingSoon ? "—" : value}
          </p>
        )}
        <p className="text-sm text-muted-foreground">{label}</p>
        {hint ? <p className="text-xs text-muted-foreground/80">{hint}</p> : null}
      </div>
    </div>
  );
}

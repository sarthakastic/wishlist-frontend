import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function CardGridSkeleton({
  count = 3,
  className,
}: {
  count?: number;
  className?: string;
}) {
  return (
    <div
      aria-busy
      aria-label="Loading"
      className={cn("grid gap-6 sm:grid-cols-2 xl:grid-cols-3", className)}
    >
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl bg-card shadow-soft ring-1 ring-border"
        >
          <Skeleton className="aspect-[16/10] rounded-none bg-blush/70" />
          <div className="space-y-3 p-5">
            <Skeleton className="h-5 w-2/3 bg-blush/70" />
            <Skeleton className="h-3 w-1/3 bg-blush/70" />
            <Skeleton className="mt-5 h-1.5 w-full bg-blush/70" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ListSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div aria-busy aria-label="Loading" className="space-y-3">
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} className="h-20 w-full rounded-2xl bg-blush/70" />
      ))}
    </div>
  );
}

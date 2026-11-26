import { cn } from "@/lib/utils";
import type { WishlistProgress as Progress } from "@/types/domain/wishlist";

export function WishlistProgress({
  progress,
  className,
}: {
  progress: Progress | undefined;
  className?: string;
}) {
  const percent = progress?.percent ?? 0;
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-baseline justify-between text-xs">
        <span className="text-muted-foreground">
          {progress
            ? progress.total
              ? `${progress.fulfilled} of ${progress.total} wishes fulfilled`
              : "No wishes yet"
            : "Loading wishes…"}
        </span>
        <span className="font-medium text-burgundy tabular-nums">{percent}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label="Wishes fulfilled"
        className="h-1.5 overflow-hidden rounded-full bg-blush"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-burgundy to-rose transition-[width] duration-700 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

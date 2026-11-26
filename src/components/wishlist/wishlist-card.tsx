import { CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { VisibilityBadge } from "@/components/wishlist/visibility-badge";
import { WishlistProgress } from "@/components/wishlist/wishlist-progress";
import { formatDate } from "@/lib/format";
import { wishlistCover } from "@/lib/images";
import { cn } from "@/lib/utils";
import type {
  WishlistProgress as Progress,
  WishlistSummary,
} from "@/types/domain/wishlist";

export function WishlistCard({
  wishlist,
  progress,
  layout = "grid",
  actions,
}: {
  wishlist: WishlistSummary;
  progress: Progress | undefined;
  layout?: "grid" | "list";
  actions?: ReactNode;
}) {
  const created = formatDate(wishlist.createdAt);
  const href = `/wishes/${wishlist.id}`;

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-card shadow-soft ring-1 ring-border transition-shadow duration-300 focus-within:ring-2 focus-within:ring-gold hover:shadow-lift",
        layout === "list" && "flex flex-col sm:flex-row",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          layout === "grid"
            ? "aspect-[16/10]"
            : "aspect-[16/10] sm:aspect-auto sm:w-64 sm:shrink-0",
        )}
      >
        <Image
          src={wishlistCover(wishlist.id)}
          alt=""
          fill
          sizes={
            layout === "grid"
              ? "(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
              : "256px"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-plum/25 to-transparent" />
        <div className="absolute top-3 left-3">
          <VisibilityBadge visibility={wishlist.visibility} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1.5">
            <h3 className="truncate text-xl font-medium">
              {/* Stretched link: the whole card is clickable, actions stay separate */}
              <Link
                href={href}
                className="after:absolute after:inset-0 focus-visible:outline-none"
              >
                {wishlist.title}
              </Link>
            </h3>
            {created ? (
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <CalendarDays className="size-3.5" />
                Created {created}
              </p>
            ) : null}
          </div>
          {actions ? <div className="relative z-10 -mt-1 -mr-2">{actions}</div> : null}
        </div>
        <WishlistProgress progress={progress} className="mt-auto" />
      </div>
    </article>
  );
}

"use client";

import { CalendarDays, Plus, Share2, Users } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

import { ShareWishlistDialog } from "@/components/wishlist/share-wishlist-dialog";
import { VisibilityBadge } from "@/components/wishlist/visibility-badge";
import { WishlistActionsMenu } from "@/components/wishlist/wishlist-actions-menu";
import { WishlistProgress } from "@/components/wishlist/wishlist-progress";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { wishlistCover } from "@/lib/images";
import type {
  WishlistDetail,
  WishlistProgress as Progress,
} from "@/types/domain/wishlist";

export function WishlistHeader({
  wishlist,
  progress,
  onAddWish,
}: {
  wishlist: WishlistDetail;
  progress: Progress | undefined;
  onAddWish?: () => void;
}) {
  const [shareOpen, setShareOpen] = useState(false);
  const created = formatDate(wishlist.createdAt);

  return (
    <header className="overflow-hidden rounded-3xl bg-card shadow-soft ring-1 ring-border">
      <div className="relative aspect-[4/3] max-h-[340px] w-full sm:aspect-[16/5]">
        <Image
          src={wishlistCover(wishlist.id)}
          alt=""
          fill
          priority
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/35 to-plum/5" />
        <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 sm:inset-x-10">
          <div className="space-y-3 text-ivory">
            <VisibilityBadge visibility={wishlist.visibility} />
            <h1 className="text-3xl font-medium text-ivory sm:text-5xl">
              {wishlist.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {created ? (
            <span className="flex items-center gap-2">
              <CalendarDays className="size-4 text-gold" />
              Created {created}
            </span>
          ) : null}
          <span className="flex items-center gap-2">
            <Users className="size-4 text-gold" />
            {wishlist.collaborators.length}{" "}
            {wishlist.collaborators.length === 1 ? "person" : "people"} with access
          </span>
          {wishlist.yourRole ? (
            <span>You&apos;re the {wishlist.yourRole}</span>
          ) : (
            <span>Viewing a public wishlist</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setShareOpen(true)}>
            <Share2 data-icon="inline-start" />
            Share
          </Button>
          {onAddWish ? (
            <Button onClick={onAddWish}>
              <Plus data-icon="inline-start" />
              Add wish
            </Button>
          ) : null}
          <WishlistActionsMenu
            wishlist={wishlist}
            role={wishlist.yourRole}
            redirectOnDelete
          />
        </div>
      </div>

      <div className="border-t border-border px-6 py-5 sm:px-8">
        <WishlistProgress progress={progress} />
      </div>

      <ShareWishlistDialog
        wishlist={wishlist}
        open={shareOpen}
        onOpenChange={setShareOpen}
      />
    </header>
  );
}

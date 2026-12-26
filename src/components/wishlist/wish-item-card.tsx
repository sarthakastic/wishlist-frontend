"use client";

import {
  Check,
  Ellipsis,
  ExternalLink,
  Gift,
  HandHeart,
  Pencil,
  RotateCcw,
  Trash2,
  Undo2,
} from "lucide-react";
import { useState } from "react";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { ContributionDialog } from "@/components/wishlist/contribution-dialog";
import { WishFormDialog } from "@/components/wishlist/wish-form-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  useDeleteWish,
  useSetWishStatus,
  useWishReservation,
} from "@/hooks/mutations/use-wish-mutations";
import { formatAmount, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { WishFunding } from "@/types/domain/contribution";
import type { Wish } from "@/types/domain/wishlist";

function hostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Who can pay towards this wish, and how much is already raised */
export interface WishContributionState {
  funding: WishFunding | undefined;
  receivingEnabled: boolean;
  commissionPercent: number;
  isOwner: boolean;
}

function contributeBlocker(wish: Wish, state: WishContributionState): string | null {
  if (wish.reservation) return "Someone is gifting this in person";
  if (!state.funding) return "Loading…";
  if (!state.receivingEnabled)
    return "The wisher hasn't set up receiving contributions yet";
  if (state.funding.remaining <= 0) return "Fully funded, or payments are in progress";
  return null;
}

/** Reserving is only for wishes nobody has paid, or is paying, towards */
function reserveBlocker(wish: Wish, funding: WishFunding | undefined): string | null {
  if (!funding) return "Loading…";
  if (funding.raised > 0 || funding.remaining < wish.amount)
    return "Friends have already chipped in for this wish";
  return null;
}

export function WishItemCard({
  wish,
  canEdit,
  contributions,
}: {
  wish: Wish;
  canEdit: boolean;
  contributions: WishContributionState;
}) {
  const [dialog, setDialog] = useState<
    "edit" | "delete" | "contribute" | "reserve" | null
  >(null);
  const setStatus = useSetWishStatus(wish.wishlistId);
  const deleteWish = useDeleteWish(wish.wishlistId);
  const reservation = useWishReservation(wish.wishlistId);
  const fulfilled = wish.status === "finished";
  const { funding } = contributions;
  const blocker = contributeBlocker(wish, contributions);
  const reserved = !fulfilled ? wish.reservation : null;
  const isGifter = !fulfilled && !contributions.isOwner;
  const reserveBlocked = reserveBlocker(wish, funding);

  return (
    <article
      className={cn(
        "flex min-w-0 flex-col rounded-2xl bg-card p-5 shadow-soft ring-1 ring-border transition-shadow hover:shadow-lift",
        fulfilled && "bg-card/70",
      )}
    >
      <div className="flex items-start gap-4">
        {/* No wish images in the backend yet: a monogram tile keeps it elegant */}
        <div
          aria-hidden
          className={cn(
            "grid size-16 shrink-0 place-items-center rounded-xl font-heading text-2xl",
            fulfilled ? "bg-success-bg text-success-fg" : "bg-sand text-burgundy",
          )}
        >
          {fulfilled ? <Check className="size-6" /> : wish.title.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="min-w-0 font-heading text-lg leading-snug font-medium [overflow-wrap:anywhere] text-plum">
              {wish.title}
            </h3>
            {canEdit ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="-mt-1 -mr-2"
                    aria-label={`Actions for ${wish.title}`}
                  >
                    <Ellipsis />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuItem onSelect={() => setDialog("edit")}>
                    <Pencil />
                    Edit
                  </DropdownMenuItem>
                  {reserved && contributions.isOwner ? (
                    <DropdownMenuItem
                      onSelect={() =>
                        reservation.mutate({ wishId: wish.id, reserve: false })
                      }
                    >
                      <Undo2 />
                      Release reservation
                    </DropdownMenuItem>
                  ) : null}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    variant="destructive"
                    onSelect={() => setDialog("delete")}
                  >
                    <Trash2 />
                    Remove
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : null}
          </div>
          <p className="text-lg font-medium text-burgundy tabular-nums">
            {formatAmount(wish.amount)}
          </p>
          {funding && funding.raised > 0 ? (
            <div className="space-y-1.5 pt-1">
              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={funding.percent}
                aria-label={`${wish.title} funding`}
                className="h-1.5 overflow-hidden rounded-full bg-blush"
              >
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${funding.percent}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground tabular-nums">
                {formatAmount(funding.raised)} raised from {funding.contributionCount}{" "}
                {funding.contributionCount === 1 ? "person" : "people"}
              </p>
            </div>
          ) : null}
          {wish.url ? (
            <a
              href={wish.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full items-center gap-1 py-1.5 text-xs text-muted-foreground underline-offset-4 hover:text-burgundy hover:underline"
            >
              <span className="truncate">{hostname(wish.url)}</span>
              <ExternalLink className="size-3 shrink-0" />
            </a>
          ) : null}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
        <Badge
          variant="outline"
          className={cn(
            "border-transparent font-medium",
            fulfilled
              ? "bg-success-bg text-success-fg"
              : reserved
                ? "bg-sand text-burgundy"
                : "bg-warning-bg text-warning-fg",
          )}
          title={reserved ? `Reserved until ${formatDate(reserved.until)}` : undefined}
        >
          {reserved ? <HandHeart data-icon="inline-start" /> : null}
          {fulfilled
            ? "Fulfilled"
            : reserved?.byYou
              ? "You're gifting this in person"
              : reserved
                ? "Reserved to gift in person"
                : "Still wished for"}
        </Badge>
        <div className="flex gap-2">
          {canEdit ? (
            <Button
              size="sm"
              variant="outline"
              disabled={setStatus.isPending}
              onClick={() =>
                setStatus.mutate({
                  wishId: wish.id,
                  status: fulfilled ? "pending" : "finished",
                })
              }
            >
              {fulfilled ? (
                <RotateCcw data-icon="inline-start" />
              ) : (
                <Check data-icon="inline-start" />
              )}
              {fulfilled ? "Reopen" : "Mark fulfilled"}
            </Button>
          ) : null}
          {isGifter && reserved?.byYou ? (
            <Button
              size="sm"
              variant="outline"
              disabled={reservation.isPending}
              onClick={() => reservation.mutate({ wishId: wish.id, reserve: false })}
            >
              <Undo2 data-icon="inline-start" />
              Release
            </Button>
          ) : null}
          {isGifter && !reserved ? (
            <Button
              size="sm"
              variant="outline"
              disabled={reserveBlocked !== null}
              title={reserveBlocked ?? "Reserve it and give it in person"}
              onClick={() => setDialog("reserve")}
            >
              <HandHeart data-icon="inline-start" />
              Gift in person
            </Button>
          ) : null}
          {isGifter && !reserved ? (
            <Button
              size="sm"
              disabled={blocker !== null}
              title={blocker ?? undefined}
              onClick={() => setDialog("contribute")}
            >
              <Gift data-icon="inline-start" />
              Contribute
            </Button>
          ) : null}
        </div>
      </div>

      {isGifter && !reserved ? (
        <ConfirmDialog
          open={dialog === "reserve"}
          onOpenChange={(open) => setDialog(open ? "reserve" : null)}
          title={`Gift “${wish.title}” in person?`}
          description="We'll reserve it for you for 30 days so nobody else buys it or chips in. The wisher sees it's reserved, but not by whom. You can release it any time."
          confirmLabel="Reserve it"
          tone="default"
          pending={reservation.isPending}
          onConfirm={() =>
            reservation.mutate(
              { wishId: wish.id, reserve: true },
              { onSuccess: () => setDialog(null) },
            )
          }
        />
      ) : null}
      {funding && blocker === null ? (
        <ContributionDialog
          wish={wish}
          funding={funding}
          commissionPercent={contributions.commissionPercent}
          open={dialog === "contribute"}
          onOpenChange={(open) => setDialog(open ? "contribute" : null)}
        />
      ) : null}
      {canEdit ? (
        <>
          <WishFormDialog
            wishlistId={wish.wishlistId}
            wish={wish}
            open={dialog === "edit"}
            onOpenChange={(open) => setDialog(open ? "edit" : null)}
          />
          <ConfirmDialog
            open={dialog === "delete"}
            onOpenChange={(open) => setDialog(open ? "delete" : null)}
            title={`Remove “${wish.title}”?`}
            description="This wish will be removed from the wishlist permanently."
            confirmLabel="Remove wish"
            pending={deleteWish.isPending}
            onConfirm={() =>
              deleteWish.mutate(wish.id, { onSuccess: () => setDialog(null) })
            }
          />
        </>
      ) : null}
    </article>
  );
}

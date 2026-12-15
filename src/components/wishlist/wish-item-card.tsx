"use client";

import {
  Check,
  Ellipsis,
  ExternalLink,
  Gift,
  Pencil,
  RotateCcw,
  Trash2,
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
import { useDeleteWish, useSetWishStatus } from "@/hooks/mutations/use-wish-mutations";
import { formatAmount } from "@/lib/format";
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

function contributeBlocker(state: WishContributionState): string | null {
  if (!state.funding) return "Loading…";
  if (!state.receivingEnabled)
    return "The wisher hasn't set up receiving contributions yet";
  if (state.funding.remaining <= 0) return "Fully funded, or payments are in progress";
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
  const [dialog, setDialog] = useState<"edit" | "delete" | "contribute" | null>(null);
  const setStatus = useSetWishStatus(wish.wishlistId);
  const deleteWish = useDeleteWish(wish.wishlistId);
  const fulfilled = wish.status === "finished";
  const { funding } = contributions;
  const blocker = contributeBlocker(contributions);

  return (
    <article
      className={cn(
        "flex flex-col rounded-2xl bg-card p-5 shadow-soft ring-1 ring-border transition-shadow hover:shadow-lift",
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
            <h3 className="font-heading text-lg leading-snug font-medium text-plum">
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
              className="inline-flex max-w-full items-center gap-1 text-xs text-muted-foreground underline-offset-4 hover:text-burgundy hover:underline"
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
            fulfilled ? "bg-success-bg text-success-fg" : "bg-warning-bg text-warning-fg",
          )}
        >
          {fulfilled ? "Fulfilled" : "Still wished for"}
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
          {fulfilled || contributions.isOwner ? null : (
            <Button
              size="sm"
              disabled={blocker !== null}
              title={blocker ?? undefined}
              onClick={() => setDialog("contribute")}
            >
              <Gift data-icon="inline-start" />
              Contribute
            </Button>
          )}
        </div>
      </div>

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

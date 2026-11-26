"use client";

import { HandCoins, Users } from "lucide-react";

import { ComingSoonBadge } from "@/components/common/coming-soon";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatAmount } from "@/lib/format";
import type { Wish } from "@/types/domain/wishlist";

/**
 * Contributions have no backend yet (no contribution model, no payment flow),
 * so this explains the feature instead of collecting money or fake pledges.
 */
export function ContributionDialog({
  wish,
  open,
  onOpenChange,
}: {
  wish: Wish;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="mb-1 flex items-center gap-2">
            <span className="eyebrow">Contribute</span>
            <ComingSoonBadge />
          </div>
          <DialogTitle className="font-heading text-2xl text-plum">
            {wish.title}
          </DialogTitle>
          <DialogDescription>
            Wish value{" "}
            <span className="font-medium text-plum">{formatAmount(wish.amount)}</span>
          </DialogDescription>
        </DialogHeader>
        <ul className="space-y-3 text-sm text-muted-foreground">
          <li className="flex gap-3">
            <HandCoins className="mt-0.5 size-4 shrink-0 text-burgundy" />
            Soon you&apos;ll be able to gift this wish in full, or put any amount towards
            it.
          </li>
          <li className="flex gap-3">
            <Users className="mt-0.5 size-4 shrink-0 text-burgundy" />
            Friends can pool together for bigger wishes, and everyone sees the progress.
          </li>
        </ul>
        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>Got it</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

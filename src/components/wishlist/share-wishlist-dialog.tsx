"use client";

import { Check, Copy, Globe, Lock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { WishlistSummary } from "@/types/domain/wishlist";

export function ShareWishlistDialog({
  wishlist,
  open,
  onOpenChange,
}: {
  wishlist: WishlistSummary;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [copied, setCopied] = useState(false);
  const url =
    typeof window === "undefined"
      ? ""
      : `${window.location.origin}/wishes/${wishlist.id}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy. Select the link and copy it manually.");
    }
  }

  const isPublic = wishlist.visibility === "public";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl text-plum">
            Share “{wishlist.title}”
          </DialogTitle>
          <DialogDescription>Send this link to friends and family.</DialogDescription>
        </DialogHeader>
        <div className="flex gap-2">
          <Input
            readOnly
            value={url}
            aria-label="Wishlist link"
            onFocus={(e) => e.target.select()}
          />
          <Button type="button" onClick={copy} className="shrink-0">
            {copied ? (
              <Check data-icon="inline-start" />
            ) : (
              <Copy data-icon="inline-start" />
            )}
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
        <p
          className={
            isPublic
              ? "flex gap-2 rounded-xl bg-success-bg px-3.5 py-3 text-xs leading-relaxed text-success-fg"
              : "flex gap-2 rounded-xl bg-warning-bg px-3.5 py-3 text-xs leading-relaxed text-warning-fg"
          }
        >
          {isPublic ? (
            <Globe className="size-4 shrink-0" />
          ) : (
            <Lock className="size-4 shrink-0" />
          )}
          {isPublic
            ? "This wishlist is public. Anyone who signs in to Wisho can open it with this link."
            : "This wishlist is private. Only collaborators can open the link. Make it public or add people as collaborators to share it."}
        </p>
      </DialogContent>
    </Dialog>
  );
}

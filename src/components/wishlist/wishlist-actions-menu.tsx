"use client";

import { Ellipsis, Pencil, Share2, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { EditWishlistDialog } from "@/components/wishlist/edit-wishlist-dialog";
import { ShareWishlistDialog } from "@/components/wishlist/share-wishlist-dialog";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDeleteWishlist } from "@/hooks/mutations/use-wishlist-mutations";
import type { WishlistRole, WishlistSummary } from "@/types/domain/wishlist";

/** Share for everyone, edit for owner/editor, delete for owner only (backend rules). */
export function WishlistActionsMenu({
  wishlist,
  role,
  redirectOnDelete = false,
}: {
  wishlist: WishlistSummary;
  role: WishlistRole | null;
  redirectOnDelete?: boolean;
}) {
  const router = useRouter();
  const [dialog, setDialog] = useState<"edit" | "share" | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const deleteWishlist = useDeleteWishlist();
  const canEdit = role === "owner" || role === "editor";
  const canDelete = role === "owner";

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Actions for ${wishlist.title}`}
          >
            <Ellipsis />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem onSelect={() => setDialog("share")}>
            <Share2 />
            Share
          </DropdownMenuItem>
          {canEdit ? (
            <DropdownMenuItem onSelect={() => setDialog("edit")}>
              <Pencil />
              Edit details
            </DropdownMenuItem>
          ) : null}
          {canDelete ? (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onSelect={() => setConfirmOpen(true)}
              >
                <Trash2 />
                Delete
              </DropdownMenuItem>
            </>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>

      <ShareWishlistDialog
        wishlist={wishlist}
        open={dialog === "share"}
        onOpenChange={(open) => setDialog(open ? "share" : null)}
      />
      {canEdit ? (
        <EditWishlistDialog
          wishlist={wishlist}
          open={dialog === "edit"}
          onOpenChange={(open) => setDialog(open ? "edit" : null)}
        />
      ) : null}
      {canDelete ? (
        <ConfirmDialog
          open={confirmOpen}
          onOpenChange={setConfirmOpen}
          title={`Delete “${wishlist.title}”?`}
          description="This permanently removes the wishlist, all of its wishes and its collaborators. This can't be undone."
          confirmLabel="Delete wishlist"
          pending={deleteWishlist.isPending}
          onConfirm={() =>
            deleteWishlist.mutate(wishlist.id, {
              onSuccess: () => {
                setConfirmOpen(false);
                if (redirectOnDelete) router.replace("/wishes");
              },
            })
          }
        />
      ) : null}
    </>
  );
}

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";

import { fieldA11y, FormField } from "@/components/common/form-field";
import { VisibilityPicker } from "@/components/wishlist/visibility-picker";
import { artForWishlist, IconPicker } from "@/components/wishlist/wishlist-art";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useUpdateWishlist } from "@/hooks/mutations/use-wishlist-mutations";
import {
  wishlistDetailsSchema,
  type WishlistDetailsValues,
} from "@/lib/validation/wishlist";
import type { WishlistSummary } from "@/types/domain/wishlist";

export function EditWishlistDialog({
  wishlist,
  open,
  onOpenChange,
}: {
  wishlist: WishlistSummary;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const update = useUpdateWishlist(wishlist.id);
  const form = useForm<WishlistDetailsValues>({
    resolver: zodResolver(wishlistDetailsSchema),
    values: {
      title: wishlist.title,
      visibility: wishlist.visibility,
      icon: wishlist.icon,
    },
  });
  const { errors } = form.formState;
  const [visibility, icon] = useWatch({
    control: form.control,
    name: ["visibility", "icon"],
  });

  const onSubmit = form.handleSubmit((values) =>
    update.mutate(values, {
      onSuccess: () => onOpenChange(false),
      onError: (error) => form.setError("root", { message: error.message }),
    }),
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl text-plum">
            Edit wishlist
          </DialogTitle>
          <DialogDescription>
            Rename it, pick its icon or change who can see it.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          <FormField id="edit-title" label="Wishlist name" error={errors.title?.message}>
            <Input
              {...fieldA11y("edit-title", errors.title?.message)}
              {...form.register("title")}
            />
          </FormField>
          <IconPicker
            value={icon ?? artForWishlist(wishlist)}
            onChange={(v) => form.setValue("icon", v, { shouldDirty: true })}
          />
          <VisibilityPicker
            value={visibility}
            onChange={(v) => form.setValue("visibility", v, { shouldDirty: true })}
          />
          {errors.root ? (
            <p className="text-sm text-error-fg">{errors.root.message}</p>
          ) : null}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={update.isPending || !form.formState.isDirty}>
              {update.isPending ? "Saving…" : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

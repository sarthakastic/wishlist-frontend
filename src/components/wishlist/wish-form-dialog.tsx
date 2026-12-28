"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";

import { fieldA11y, FormField } from "@/components/common/form-field";
import {
  FieldLoading,
  LinkHint,
  LinkLoading,
} from "@/components/wishlist/autofill-loading";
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
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useCreateWish, useUpdateWish } from "@/hooks/mutations/use-wish-mutations";
import { useLinkAutofill } from "@/hooks/use-link-autofill";
import { DISPLAY_CURRENCY } from "@/lib/config";
import { ApiError } from "@/lib/api/api-error";
import {
  parseAmount,
  wishWithStatusSchema,
  type WishWithStatusValues,
} from "@/lib/validation/wishlist";
import type { Wish } from "@/types/domain/wishlist";

const FIELD_MAP: Record<string, keyof WishWithStatusValues> = {
  name: "title",
  amount: "amount",
  url: "url",
  status: "status",
};

/** Add a wish, or edit one when `wish` is given. */
export function WishFormDialog({
  wishlistId,
  wish,
  open,
  onOpenChange,
}: {
  wishlistId: number;
  wish?: Wish;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const create = useCreateWish(wishlistId);
  const update = useUpdateWish(wishlistId);
  const pending = create.isPending || update.isPending;

  const form = useForm<WishWithStatusValues>({
    resolver: zodResolver(wishWithStatusSchema),
    values: wish
      ? {
          title: wish.title,
          amount: String(wish.amount),
          url: wish.url ?? "",
          status: wish.status,
        }
      : { title: "", amount: "", url: "", status: "pending" },
  });
  const { errors } = form.formState;
  const [status, url] = useWatch({ control: form.control, name: ["status", "url"] });
  const autofill = useLinkAutofill({
    url,
    getValues: form.getValues,
    setField: (field, value) => {
      form.setValue(field, value, { shouldDirty: true });
      form.clearErrors(field);
    },
    focusField: (field) => form.setFocus(field),
  });

  function showApiError(error: ApiError) {
    if (error.fieldErrors.length) {
      error.fieldErrors.forEach(({ field, message }) => {
        const name = FIELD_MAP[field];
        if (name) form.setError(name, { message });
      });
    } else {
      form.setError("root", { message: error.message });
    }
  }

  const onSubmit = form.handleSubmit((values) => {
    const input = {
      title: values.title,
      amount: parseAmount(values.amount),
      url: values.url || null,
      status: values.status,
    };
    const options = {
      onSuccess: () => {
        onOpenChange(false);
        if (!wish) form.reset();
      },
      onError: showApiError,
    };
    if (wish) update.mutate({ wishId: wish.id, input }, options);
    else create.mutate(input, options);
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl text-plum">
            {wish ? "Edit wish" : "Add a wish"}
          </DialogTitle>
          <DialogDescription>
            {wish
              ? "Update the details of this wish."
              : "Something they would truly love."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          <FormField
            id="wish-url"
            label="Product or experience link"
            optional
            hint={
              <LinkHint
                loading={autofill.loading}
                message={autofill.message}
                fallback="Paste a link and we'll try to fill in the name and price"
              />
            }
            error={errors.url?.message}
          >
            <LinkLoading loading={autofill.loading}>
              <Input
                {...fieldA11y("wish-url", errors.url?.message)}
                type="url"
                placeholder="https://"
                aria-busy={autofill.loading}
                {...form.register("url")}
                onPaste={autofill.onPaste}
              />
            </LinkLoading>
          </FormField>
          <FormField id="wish-title" label="Wish" error={errors.title?.message}>
            <FieldLoading loading={autofill.loading} className="w-3/5">
              <Input
                {...fieldA11y("wish-title", errors.title?.message)}
                placeholder="e.g. Espresso machine"
                {...form.register("title")}
              />
            </FieldLoading>
          </FormField>
          <FormField
            id="wish-amount"
            label={`Amount (${DISPLAY_CURRENCY})`}
            error={errors.amount?.message}
          >
            <FieldLoading loading={autofill.loading} className="w-16">
              <Input
                {...fieldA11y("wish-amount", errors.amount?.message)}
                inputMode="decimal"
                placeholder="25000"
                {...form.register("amount")}
              />
            </FieldLoading>
          </FormField>
          {wish ? (
            <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
              <Label htmlFor="wish-status" className="text-sm text-plum">
                Fulfilled
              </Label>
              <Switch
                id="wish-status"
                checked={status === "finished"}
                onCheckedChange={(checked) =>
                  form.setValue("status", checked ? "finished" : "pending", {
                    shouldDirty: true,
                  })
                }
              />
            </div>
          ) : null}
          {errors.root ? (
            <p className="text-sm text-error-fg">{errors.root.message}</p>
          ) : null}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={pending}>
              {pending ? "Saving…" : wish ? "Save changes" : "Add wish"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

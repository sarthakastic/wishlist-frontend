"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Landmark, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { fieldA11y, FormField } from "@/components/common/form-field";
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
import { Textarea } from "@/components/ui/textarea";
import { useStartContribution } from "@/hooks/mutations/use-contribution-mutations";
import { ApiError } from "@/lib/api/api-error";
import { openCashfreeCheckout } from "@/lib/cashfree";
import { DISPLAY_CURRENCY } from "@/lib/config";
import { formatAmount } from "@/lib/format";
import {
  contributionSchema,
  type ContributionValues,
} from "@/lib/validation/contribution";
import { parseAmount } from "@/lib/validation/wishlist";
import type { WishFunding } from "@/types/domain/contribution";
import type { Wish } from "@/types/domain/wishlist";

const FIELD_MAP: Record<string, keyof ContributionValues> = {
  amount: "amount",
  phone: "phone",
  message: "message",
};

/**
 * Collects the amount, then hands over to Cashfree's payment popup. The money
 * is split by Cashfree: the wisher's share settles straight to their bank.
 */
export function ContributionDialog({
  wish,
  funding,
  commissionPercent,
  open,
  onOpenChange,
}: {
  wish: Wish;
  funding: WishFunding;
  commissionPercent: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const start = useStartContribution(wish.wishlistId);
  const remaining = funding.remaining;

  const schema = useMemo(() => contributionSchema(remaining), [remaining]);
  const form = useForm<ContributionValues>({
    resolver: zodResolver(schema),
    defaultValues: { amount: "", phone: "", message: "", isAnonymous: false },
  });
  const { errors } = form.formState;
  const isAnonymous = useWatch({ control: form.control, name: "isAnonymous" });
  const busy = start.isPending;

  function showApiError(error: unknown) {
    const apiError = error instanceof ApiError ? error : null;
    if (apiError?.fieldErrors.length) {
      apiError.fieldErrors.forEach(({ field, message }) => {
        const name = FIELD_MAP[field];
        if (name) form.setError(name, { message });
      });
      return;
    }
    form.setError("root", {
      message: error instanceof Error ? error.message : "Something went wrong.",
    });
  }

  const onSubmit = form.handleSubmit(async (values) => {
    let started;
    try {
      started = await start.mutateAsync({
        wishId: wish.id,
        amount: parseAmount(values.amount),
        phone: values.phone,
        message: values.message,
        isAnonymous: values.isAnonymous,
      });
    } catch (error) {
      showApiError(error);
      return;
    }

    const { contribution, checkout } = started;
    const statusPage = `/contributions/${contribution.id}?checkout=1`;
    if (!checkout) {
      router.push(statusPage);
      return;
    }

    // Close ours first: a modal dialog would block clicks in Cashfree's popup
    onOpenChange(false);
    form.reset();
    try {
      const result = await openCashfreeCheckout(checkout.paymentSessionId, checkout.mode);
      if (result.redirect) return;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Payment window failed");
    }
    // Paid, failed or closed: the status page confirms with the backend either way
    router.push(statusPage);
  });

  return (
    <Dialog open={open} onOpenChange={(next) => !busy && onOpenChange(next)}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <span className="mb-1 eyebrow">Contribute</span>
          <DialogTitle className="font-heading text-2xl text-plum">
            {wish.title}
          </DialogTitle>
          <DialogDescription>
            {formatAmount(funding.raised)} raised of {formatAmount(wish.amount)} ·{" "}
            <span className="font-medium text-plum">{formatAmount(remaining)} to go</span>
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          <FormField
            id="contribution-amount"
            label={`Amount (${DISPLAY_CURRENCY})`}
            error={errors.amount?.message}
          >
            <div className="flex gap-2">
              <Input
                {...fieldA11y("contribution-amount", errors.amount?.message)}
                inputMode="decimal"
                placeholder="500"
                autoFocus
                {...form.register("amount")}
              />
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  form.setValue("amount", String(remaining), { shouldValidate: true })
                }
              >
                Gift the rest
              </Button>
            </div>
          </FormField>
          <FormField
            id="contribution-phone"
            label="Mobile number"
            hint="Cashfree needs it for the payment. Wisho doesn't store it."
            error={errors.phone?.message}
          >
            <Input
              {...fieldA11y("contribution-phone", errors.phone?.message)}
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="9876543210"
              maxLength={10}
              {...form.register("phone")}
            />
          </FormField>
          <FormField
            id="contribution-message"
            label="Message"
            optional
            error={errors.message?.message}
          >
            <Textarea
              {...fieldA11y("contribution-message", errors.message?.message)}
              rows={2}
              placeholder="Happy birthday! 🎉"
              {...form.register("message")}
            />
          </FormField>
          <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
            <Label htmlFor="contribution-anonymous" className="text-sm text-plum">
              Hide my name from others
            </Label>
            <Switch
              id="contribution-anonymous"
              checked={isAnonymous}
              onCheckedChange={(checked) => form.setValue("isAnonymous", checked)}
            />
          </div>

          <ul className="space-y-2 text-xs leading-relaxed text-muted-foreground">
            <li className="flex gap-2">
              <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-success-fg" />
              You pay securely in Cashfree&apos;s payment window (UPI, cards, netbanking).
              Wisho never sees your card or bank details.
            </li>
            <li className="flex gap-2">
              <Landmark className="mt-0.5 size-3.5 shrink-0 text-burgundy" />
              {commissionPercent > 0
                ? `Cashfree sends the wisher's share straight to their bank account. Wisho keeps a ${commissionPercent}% platform fee.`
                : "Cashfree sends the full amount straight to the wisher's bank account. No platform fee."}
            </li>
          </ul>

          {errors.root ? (
            <p role="alert" className="text-sm text-error-fg">
              {errors.root.message}
            </p>
          ) : null}
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={busy}>
              {busy ? "Starting…" : "Continue to payment"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Landmark, RefreshCw, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import { fieldA11y } from "@/components/common/form-field";
import { Skeleton } from "@/components/dashboard-lime/parts";
import { LimeButton, LimeField, limeInput } from "@/components/settings/lime-ui";
import {
  useRefreshReceivingAccount,
  useRemoveReceivingAccount,
  useSaveReceivingAccount,
} from "@/hooks/mutations/use-contribution-mutations";
import { useReceivingAccount } from "@/hooks/queries/use-contributions";
import { ApiError } from "@/lib/api/api-error";
import {
  receivingAccountSchema,
  type ReceivingAccountValues,
} from "@/lib/validation/contribution";
import { cn } from "@/lib/utils";
import type { ReceivingAccount, ReceivingStatus } from "@/types/domain/contribution";

const STATUS: Record<ReceivingStatus, { label: string; className: string }> = {
  active: { label: "Active", className: "bg-land-lime text-land-on-lime" },
  pending: { label: "Verifying", className: "border border-land-border text-land-text" },
  failed: {
    label: "Needs attention",
    className: "border border-land-danger text-land-danger",
  },
};

const FIELD_MAP: Record<string, keyof ReceivingAccountValues> = {
  account_holder: "accountHolder",
  phone: "phone",
  pan: "pan",
  bank_account_number: "bankAccountNumber",
  bank_ifsc: "bankIfsc",
  vpa: "vpa",
};

/**
 * Wisher onboarding: registers them with Cashfree Easy Split so contributions
 * settle straight to their bank. Only masked details ever come back.
 */
export function ReceivingAccountPanel() {
  const { data: account, isPending, error, refetch } = useReceivingAccount();
  const [editing, setEditing] = useState(false);

  return (
    <section
      id="receiving"
      className="l-card scroll-mt-24 space-y-6 rounded-3xl p-6 sm:p-8"
    >
      <div className="flex gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-land-lime text-land-on-lime">
          <Landmark className="size-5" />
        </span>
        <div className="space-y-1">
          <h2 className="font-land-sans text-xl font-medium tracking-tight text-land-text">
            Receiving contributions
          </h2>
          <p className="text-sm text-land-muted">
            Where friends&apos; contributions to your wishes are paid out. Cashfree
            verifies your details and settles your share to this account, usually within 2
            working days.
          </p>
        </div>
      </div>

      {isPending ? (
        <Skeleton className="h-40" />
      ) : error ? (
        <div className="rounded-2xl border border-land-border p-5 text-sm">
          <p className="font-medium">We couldn&apos;t load your receiving account.</p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-2 text-land-accent underline-offset-4 hover:underline"
          >
            Try again
          </button>
        </div>
      ) : account && !editing ? (
        <AccountSummary account={account} onReplace={() => setEditing(true)} />
      ) : (
        <ReceivingAccountForm
          replace={Boolean(account)}
          onCancel={account ? () => setEditing(false) : undefined}
          onSaved={() => setEditing(false)}
        />
      )}
    </section>
  );
}

function AccountSummary({
  account,
  onReplace,
}: {
  account: ReceivingAccount;
  onReplace: () => void;
}) {
  const refresh = useRefreshReceivingAccount();
  const remove = useRemoveReceivingAccount();
  const [confirmRemove, setConfirmRemove] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-land-border bg-land-elevated px-5 py-4">
        <div className="min-w-0 space-y-1 text-sm [overflow-wrap:anywhere]">
          <p className="text-base font-medium">{account.accountHolder}</p>
          <p className="text-land-muted tabular-nums">
            {account.instrumentType === "upi"
              ? `UPI ${account.vpa}`
              : `A/c ${account.bankAccountNumber} · ${account.bankIfsc}`}
          </p>
          <p className="text-xs text-land-muted">PAN {account.pan}</p>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium",
            STATUS[account.status].className,
          )}
        >
          {account.status === "pending" ? (
            <span className="l-pulse-dot size-1.5 rounded-full bg-land-lime" />
          ) : null}
          {STATUS[account.status].label}
        </span>
      </div>

      {account.status === "pending" ? (
        <p className="text-sm text-land-muted">
          Cashfree is verifying your details. KYC usually takes 24 to 48 hours to
          complete. Friends can contribute once your account is active.
        </p>
      ) : null}
      {account.status === "failed" && account.statusReason ? (
        <p role="alert" className="text-sm text-land-danger">
          {account.statusReason}
        </p>
      ) : null}

      {confirmRemove ? (
        <div
          role="alertdialog"
          aria-labelledby="stop-receiving-title"
          className="space-y-4 rounded-2xl border border-land-danger/60 p-5"
        >
          <div className="space-y-1">
            <p id="stop-receiving-title" className="font-medium">
              Stop receiving contributions?
            </p>
            <p className="text-sm text-land-muted">
              Friends won&apos;t be able to contribute to your wishes until you add an
              account again. Money already paid still reaches you.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <LimeButton
              variant="danger"
              className="border border-land-danger"
              disabled={remove.isPending}
              onClick={() =>
                remove.mutate(undefined, { onSuccess: () => setConfirmRemove(false) })
              }
            >
              {remove.isPending ? "Stopping…" : "Stop receiving"}
            </LimeButton>
            <LimeButton variant="outline" onClick={() => setConfirmRemove(false)}>
              Keep it
            </LimeButton>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {account.status !== "active" ? (
            <LimeButton
              variant="outline"
              disabled={refresh.isPending}
              onClick={() => refresh.mutate()}
            >
              <RefreshCw className={cn("size-4", refresh.isPending && "animate-spin")} />
              Check status
            </LimeButton>
          ) : null}
          <LimeButton
            variant={account.status === "failed" ? "lime" : "outline"}
            onClick={onReplace}
          >
            {account.status === "failed" ? "Fix details" : "Change account"}
          </LimeButton>
          <LimeButton variant="danger" onClick={() => setConfirmRemove(true)}>
            Stop receiving
          </LimeButton>
        </div>
      )}
    </div>
  );
}

function ReceivingAccountForm({
  replace,
  onCancel,
  onSaved,
}: {
  replace: boolean;
  onCancel?: () => void;
  onSaved: () => void;
}) {
  const save = useSaveReceivingAccount();
  const form = useForm<ReceivingAccountValues>({
    resolver: zodResolver(receivingAccountSchema),
    defaultValues: {
      accountHolder: "",
      phone: "",
      pan: "",
      method: "bank",
      bankAccountNumber: "",
      bankIfsc: "",
      vpa: "",
    },
  });
  const { errors } = form.formState;
  const method = useWatch({ control: form.control, name: "method" });

  function showApiError(error: ApiError) {
    if (error.fieldErrors.length) {
      error.fieldErrors.forEach(({ field, message }) => {
        const name = FIELD_MAP[field];
        if (name) form.setError(name, { message });
        else form.setError("root", { message });
      });
    } else {
      form.setError("root", { message: error.message });
    }
  }

  const onSubmit = form.handleSubmit((values) =>
    save.mutate(
      {
        replace,
        input: {
          accountHolder: values.accountHolder,
          phone: values.phone,
          pan: values.pan,
          method: values.method,
          bankAccountNumber: values.bankAccountNumber,
          bankIfsc: values.bankIfsc,
          vpa: values.vpa,
        },
      },
      {
        onSuccess: () => {
          form.reset();
          onSaved();
        },
        onError: showApiError,
      },
    ),
  );

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <LimeField
          id="receiving-name"
          label="Account holder name"
          hint="As on your bank account and PAN"
          error={errors.accountHolder?.message}
          className="sm:col-span-2"
        >
          <input
            {...fieldA11y("receiving-name", errors.accountHolder?.message)}
            className={limeInput}
            autoComplete="name"
            {...form.register("accountHolder")}
          />
        </LimeField>
        <LimeField id="receiving-pan" label="PAN" error={errors.pan?.message}>
          <input
            {...fieldA11y("receiving-pan", errors.pan?.message)}
            className={cn(limeInput, "uppercase")}
            maxLength={10}
            autoComplete="off"
            placeholder="ABCDE1234F"
            {...form.register("pan")}
          />
        </LimeField>
        <LimeField
          id="receiving-phone"
          label="Mobile number"
          error={errors.phone?.message}
        >
          <input
            {...fieldA11y("receiving-phone", errors.phone?.message)}
            className={limeInput}
            inputMode="numeric"
            maxLength={10}
            autoComplete="tel-national"
            placeholder="9876543210"
            {...form.register("phone")}
          />
        </LimeField>
      </div>

      <div
        role="radiogroup"
        aria-label="Receive to"
        className="inline-flex rounded-full border border-land-border p-1"
      >
        {(
          [
            ["bank", "Bank account"],
            ["upi", "UPI ID"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={method === value}
            onClick={() => form.setValue("method", value)}
            className={cn(
              "rounded-full px-5 py-2 text-sm transition-colors",
              method === value
                ? "bg-land-lime text-land-on-lime"
                : "text-land-muted hover:text-land-text",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {method === "bank" ? (
        <div className="grid gap-5 sm:grid-cols-2">
          <LimeField
            id="receiving-account"
            label="Account number"
            error={errors.bankAccountNumber?.message}
          >
            <input
              {...fieldA11y("receiving-account", errors.bankAccountNumber?.message)}
              className={limeInput}
              inputMode="numeric"
              autoComplete="off"
              {...form.register("bankAccountNumber")}
            />
          </LimeField>
          <LimeField id="receiving-ifsc" label="IFSC" error={errors.bankIfsc?.message}>
            <input
              {...fieldA11y("receiving-ifsc", errors.bankIfsc?.message)}
              className={cn(limeInput, "uppercase")}
              maxLength={11}
              autoComplete="off"
              placeholder="HDFC0001234"
              {...form.register("bankIfsc")}
            />
          </LimeField>
        </div>
      ) : (
        <LimeField id="receiving-vpa" label="UPI ID" error={errors.vpa?.message}>
          <input
            {...fieldA11y("receiving-vpa", errors.vpa?.message)}
            className={limeInput}
            autoComplete="off"
            placeholder="name@okbank"
            {...form.register("vpa")}
          />
        </LimeField>
      )}

      <p className="flex gap-2 text-xs leading-relaxed text-land-muted">
        <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-land-accent" />
        These go to Cashfree for verification (a ₹1 test deposit). Wisho keeps only the
        last 4 digits of your account number and PAN.
      </p>

      {errors.root ? (
        <p role="alert" className="text-sm text-land-danger">
          {errors.root.message}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <LimeButton type="submit" disabled={save.isPending}>
          {save.isPending
            ? "Submitting…"
            : replace
              ? "Save new account"
              : "Submit details"}
        </LimeButton>
        {onCancel ? (
          <LimeButton variant="outline" onClick={onCancel}>
            Cancel
          </LimeButton>
        ) : null}
      </div>
    </form>
  );
}

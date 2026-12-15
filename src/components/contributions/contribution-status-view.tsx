"use client";

import { CircleCheck, CircleX, Clock, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Skeleton } from "@/components/dashboard-lime/parts";
import { LimeButton } from "@/components/settings/lime-ui";
import { useContribution } from "@/hooks/queries/use-contributions";
import { openCashfreeCheckout } from "@/lib/cashfree";
import { formatAmount } from "@/lib/format";
import { cn } from "@/lib/utils";

/**
 * Where checkout lands (also Cashfree's return_url). Shows what the backend
 * confirmed with Cashfree, never what the payment popup reported.
 */
export function ContributionStatusView({ contributionId }: { contributionId: number }) {
  const searchParams = useSearchParams();
  // Coming back from checkout: keep checking for a little while
  const [pollSince, setPollSince] = useState<number | null>(() =>
    searchParams.has("checkout") || searchParams.has("order_id") ? Date.now() : null,
  );
  const query = useContribution(contributionId, pollSince);
  const [retrying, setRetrying] = useState(false);

  if (!Number.isInteger(contributionId) || contributionId <= 0) {
    return <Problem title="We couldn't find this contribution" />;
  }
  if (query.isPending) return <Skeleton className="mx-auto mt-10 h-80 max-w-xl" />;
  if (query.isError) {
    return (
      <Problem
        title="We couldn't load this contribution"
        onRetry={() => void query.refetch()}
      />
    );
  }

  const contribution = query.data;
  const polling = contribution.status === "CREATED" && query.isFetching;
  const checkout = contribution.checkout;

  async function payAgain() {
    if (!checkout) return;
    setRetrying(true);
    try {
      await openCashfreeCheckout(checkout.paymentSessionId, checkout.mode);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Payment window failed");
    } finally {
      setRetrying(false);
      setPollSince(Date.now());
      void query.refetch();
    }
  }

  const wishLink = contribution.wishlistId
    ? `/wishes/${contribution.wishlistId}`
    : "/wishes";

  const view = {
    PAID: {
      icon: <CircleCheck className="size-9" />,
      tone: "bg-land-lime text-land-on-lime",
      title: "Thank you! Your contribution is confirmed",
      body: `${formatAmount(contribution.amount)} towards “${contribution.wishTitle}”. Cashfree will settle the wisher's share to their bank account.`,
    },
    CREATED: {
      icon: polling ? (
        <LoaderCircle className="size-9 animate-spin" />
      ) : (
        <Clock className="size-9" />
      ),
      tone: "border border-land-border text-land-accent",
      title: polling ? "Confirming your payment…" : "Payment not completed yet",
      body: contribution.failureReason
        ? "Your last payment attempt didn't go through. No money was taken. You can try again."
        : "We haven't received a confirmed payment for this contribution yet. If you paid, it can take a minute to show up.",
    },
    FAILED: {
      icon: <CircleX className="size-9" />,
      tone: "border border-land-danger text-land-danger",
      title: "This contribution didn't go through",
      body: "No money was taken. You can start a new contribution from the wishlist.",
    },
    EXPIRED: {
      icon: <CircleX className="size-9" />,
      tone: "bg-land-elevated text-land-muted",
      title: "This payment window expired",
      body: "No money was taken. You can start a new contribution from the wishlist.",
    },
  }[contribution.status];

  return (
    <div className="l-fade-in l-card mx-auto mt-10 max-w-xl rounded-[2rem] p-8 text-center sm:p-10">
      <span
        className={cn(
          "mx-auto mb-6 grid size-20 place-items-center rounded-full",
          view.tone,
        )}
      >
        {view.icon}
      </span>
      {contribution.status === "PAID" ? (
        <p className="font-land-serif text-6xl leading-none text-land-accent italic">
          {formatAmount(contribution.amount)}
        </p>
      ) : null}
      <h1 className="mt-4 font-land-sans text-3xl font-medium tracking-[-0.04em] text-land-text">
        {view.title}
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-land-muted">{view.body}</p>
      {contribution.message ? (
        <p className="mt-5 font-land-serif text-xl italic">“{contribution.message}”</p>
      ) : null}

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {contribution.status === "CREATED" && checkout && !polling ? (
          <LimeButton disabled={retrying} onClick={payAgain}>
            {retrying ? "Opening…" : "Complete payment"}
          </LimeButton>
        ) : null}
        {contribution.status === "CREATED" && !polling ? (
          <LimeButton
            variant="outline"
            onClick={() => {
              setPollSince(Date.now());
              void query.refetch();
            }}
          >
            Check again
          </LimeButton>
        ) : null}
        <Link
          href={wishLink}
          className={cn(
            "inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-medium transition-colors",
            contribution.status === "PAID"
              ? "l-btn-shine bg-land-lime text-land-on-lime hover:bg-land-lime-hover"
              : "border border-land-border hover:border-land-text",
          )}
        >
          Back to the wishlist
        </Link>
        <Link
          href="/contributions"
          className="inline-flex h-11 items-center justify-center rounded-full px-5 text-sm text-land-muted hover:text-land-text"
        >
          All contributions
        </Link>
      </div>
    </div>
  );
}

function Problem({ title, onRetry }: { title: string; onRetry?: () => void }) {
  return (
    <div className="l-card mx-auto mt-10 max-w-xl rounded-[2rem] p-8 text-center">
      <p className="text-xl font-medium">{title}</p>
      <div className="mt-6 flex justify-center gap-2">
        {onRetry ? <LimeButton onClick={onRetry}>Try again</LimeButton> : null}
        <Link
          href="/contributions"
          className="inline-flex h-11 items-center rounded-full border border-land-border px-5 text-sm hover:border-land-text"
        >
          All contributions
        </Link>
      </div>
    </div>
  );
}

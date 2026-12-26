"use client";

import { ArrowDownLeft, ArrowUpRight, HandCoins } from "lucide-react";
import Link from "next/link";
import { useState, type CSSProperties } from "react";

import { LimeAvatar, Skeleton } from "@/components/dashboard-lime/parts";
import { Mark } from "@/components/landing/sections";
import {
  useMyContributions,
  useReceivedContributions,
} from "@/hooks/queries/use-contributions";
import { formatAmount, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Contribution, ContributionStatus } from "@/types/domain/contribution";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

type Tab = "given" | "received";

export function ContributionsView() {
  const given = useMyContributions();
  const received = useReceivedContributions();
  const [tab, setTab] = useState<Tab>("given");

  const paidGiven = (given.data ?? []).filter((c) => c.status === "PAID");
  const givenTotal = paidGiven.reduce((sum, c) => sum + c.amount, 0);
  const receivedTotal = (received.data ?? []).reduce(
    (sum, c) => sum + (c.recipientAmount ?? 0),
    0,
  );
  const current = tab === "given" ? given : received;

  return (
    <>
      <div className="mt-10">
        <p className="text-xs tracking-[0.2em] text-land-muted uppercase">
          Contributions
        </p>
        <h1
          className="l-fade-in mt-3 font-land-sans text-[clamp(2.4rem,5vw,4.2rem)] leading-[1] font-medium tracking-[-0.05em] text-land-text"
          style={delay(0)}
        >
          Every gift,{" "}
          <Mark play delay={500}>
            accounted for.
          </Mark>
        </h1>
        <p className="l-fade-in mt-4 max-w-xl text-land-muted" style={delay(80)}>
          What you&apos;ve given towards friends&apos; wishes, and what you&apos;ve
          received on yours.
        </p>
      </div>

      {/* Totals: on phones the received amount gets its own row */}
      <section
        aria-label="Totals"
        className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4"
      >
        <div
          className="l-fade-in col-span-2 min-w-0 rounded-3xl bg-land-lime p-4 text-land-on-lime sm:col-span-1 sm:p-5"
          style={delay(100)}
        >
          <p className="text-xs font-semibold tracking-[0.16em] uppercase">Received</p>
          <p className="mt-6 font-land-serif text-[clamp(1.6rem,4vw,2.4rem)] leading-none [overflow-wrap:anywhere] italic">
            {received.isPending ? "…" : formatAmount(receivedTotal)}
          </p>
        </div>
        <Total
          label="Given"
          value={given.isPending ? "…" : formatAmount(givenTotal)}
          d={160}
        />
        <Total
          label="Gifts made"
          value={given.isPending ? "…" : String(paidGiven.length)}
          d={220}
        />
      </section>

      {/* Given / received */}
      <section className="l-card mt-6 rounded-3xl p-4 sm:p-6">
        <div role="tablist" aria-label="Contributions" className="flex flex-wrap gap-2">
          {(
            [
              ["given", "Given", ArrowUpRight, given.data?.length],
              ["received", "Received", ArrowDownLeft, received.data?.length],
            ] as const
          ).map(([id, label, Icon, count]) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`contrib-tab-${id}`}
              aria-selected={tab === id}
              aria-controls="contrib-panel"
              onClick={() => setTab(id)}
              className={cn(
                "flex items-center gap-2 rounded-full border px-3 py-2 text-sm transition-colors sm:px-4",
                tab === id
                  ? "border-land-lime bg-land-lime text-land-on-lime"
                  : "border-land-border text-land-muted hover:border-land-text hover:text-land-text",
              )}
            >
              <Icon className="size-4" />
              {label}
              <span
                className={cn(
                  "rounded-full px-1.5 text-xs tabular-nums",
                  tab === id ? "bg-land-on-lime/15" : "bg-land-elevated",
                )}
              >
                {count ?? "·"}
              </span>
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id="contrib-panel"
          aria-labelledby={`contrib-tab-${tab}`}
          className="mt-4"
        >
          {current.isPending ? (
            <Skeleton className="h-48" />
          ) : current.isError ? (
            <div className="rounded-2xl border border-land-border p-5 text-sm">
              <p className="font-medium">We couldn&apos;t load your contributions.</p>
              <button
                type="button"
                onClick={() => void current.refetch()}
                className="mt-2 text-land-accent underline-offset-4 hover:underline"
              >
                Try again
              </button>
            </div>
          ) : current.data.length === 0 ? (
            <div className="flex flex-col items-start gap-3 rounded-2xl border border-dashed border-land-border p-8">
              <span className="grid size-11 place-items-center rounded-2xl bg-land-lime text-land-on-lime">
                <HandCoins className="size-5" />
              </span>
              <p className="text-lg font-medium">
                {tab === "given" ? "You haven't contributed yet" : "Nothing received yet"}
              </p>
              <p className="max-w-sm text-sm text-land-muted">
                {tab === "given"
                  ? "Open a friend's wishlist and gift a wish whole, or chip in towards it."
                  : "Share a wishlist with friends. Their contributions show up here once paid."}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-land-border">
              {current.data.map((c) => (
                <ContributionRow
                  key={c.id}
                  contribution={c}
                  asRecipient={tab === "received"}
                />
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}

function Total({ label, value, d }: { label: string; value: string; d: number }) {
  return (
    <div className="l-fade-in l-card min-w-0 rounded-3xl p-4 sm:p-5" style={delay(d)}>
      <p className="text-xs tracking-[0.16em] text-land-muted uppercase">{label}</p>
      <p className="mt-6 font-land-serif text-[clamp(1.6rem,4vw,2.4rem)] leading-none [overflow-wrap:anywhere] italic">
        {value}
      </p>
    </div>
  );
}

const STATUS: Record<ContributionStatus, { label: string; className: string }> = {
  PAID: { label: "Paid", className: "bg-land-lime text-land-on-lime" },
  CREATED: {
    label: "Awaiting payment",
    className: "border border-land-border text-land-text",
  },
  FAILED: {
    label: "Not completed",
    className: "border border-land-danger text-land-danger",
  },
  EXPIRED: { label: "Expired", className: "bg-land-elevated text-land-muted" },
};

function ContributionRow({
  contribution: c,
  asRecipient,
}: {
  contribution: Contribution;
  asRecipient: boolean;
}) {
  const name = c.contributor?.name ?? (c.isAnonymous ? "Anonymous" : "Someone");
  return (
    <li className="flex items-start gap-4 py-4">
      <LimeAvatar name={c.isMine ? "You" : name} src={c.contributor?.avatarUrl} />
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <p className="min-w-0 text-sm [overflow-wrap:anywhere]">
            <span className="font-medium">{c.isMine ? "You" : name}</span>{" "}
            <span className="text-land-muted">for</span>{" "}
            {c.wishlistId ? (
              <Link
                href={`/wishes/${c.wishlistId}`}
                className="font-medium underline-offset-4 hover:underline"
              >
                {c.wishTitle}
              </Link>
            ) : (
              <span className="font-medium">{c.wishTitle}</span>
            )}
          </p>
          <p
            className={cn(
              "font-land-serif text-xl italic tabular-nums",
              asRecipient && "text-land-accent",
            )}
          >
            {asRecipient ? "+" : ""}
            {formatAmount(asRecipient ? (c.recipientAmount ?? c.amount) : c.amount)}
          </p>
        </div>
        {c.message ? (
          <p className="text-sm leading-relaxed text-land-muted">“{c.message}”</p>
        ) : null}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1 text-xs text-land-muted">
          <span>{formatDate(c.paidAt ?? c.createdAt)}</span>
          {!asRecipient ? (
            <span
              className={cn(
                "rounded-full px-2.5 py-0.5 font-medium",
                STATUS[c.status].className,
              )}
            >
              {STATUS[c.status].label}
            </span>
          ) : null}
          {!asRecipient && c.status === "CREATED" ? (
            <Link
              href={`/contributions/${c.id}`}
              className="font-medium text-land-accent underline-offset-4 hover:underline"
            >
              Check status
            </Link>
          ) : null}
        </div>
      </div>
    </li>
  );
}

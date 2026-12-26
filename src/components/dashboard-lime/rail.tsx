"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";

import {
  ActivityRow,
  Bar,
  EmptyActivity,
  ErrorNote,
  Greeting,
  NewWishlistLink,
  ReceivingNudge,
  SignOutButton,
  Skeleton,
} from "@/components/dashboard-lime/parts";
import { RailShell } from "@/components/dashboard-lime/rail-shell";
import { useDashboardData } from "@/components/dashboard-lime/use-dashboard-data";
import {
  Tagline,
  WishlistMeta,
  WishlistTabs,
} from "@/components/dashboard-lime/wishlist-tabs";
import { Mark } from "@/components/landing/sections";
import { artForWishlist, LineArt } from "@/components/wishlist/wishlist-art";

// The dashboard: a solid lime icon rail, KPI strip, tabbed wishlists and an activity column

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function RailDashboard() {
  const data = useDashboardData();

  return (
    <RailShell>
      <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
        <div className="min-w-0">
          <h1
            className="l-fade-in font-land-sans text-[clamp(2.4rem,5vw,4.2rem)] leading-[1] font-medium tracking-[-0.05em] [overflow-wrap:anywhere] text-land-text"
            style={delay(0)}
          >
            <Greeting name={data.user?.name} />.
            <br />
            Here&apos;s what&apos;s{" "}
            <Mark play delay={600}>
              wished for.
            </Mark>
          </h1>
          <Tagline className="l-fade-in mt-4" />
        </div>
        <NewWishlistLink />
      </div>

      {data.error ? (
        <div className="mt-10">
          <ErrorNote onRetry={data.retry} />
        </div>
      ) : (
        <div className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="min-w-0 space-y-6">
            {/* KPI strip (no money totals; those live on the Contributions page) */}
            <section
              aria-label="Overview"
              className="grid grid-cols-3 gap-2 max-[300px]:grid-cols-1 min-[400px]:gap-3 sm:gap-4"
            >
              <div
                className="l-fade-in rounded-3xl bg-land-lime p-3 text-land-on-lime min-[400px]:p-4 sm:p-5"
                style={delay(100)}
              >
                <p className="text-[0.6875rem] font-semibold tracking-[0.04em] uppercase min-[400px]:tracking-[0.1em] sm:text-xs sm:tracking-[0.16em]">
                  Wishlists
                </p>
                <p className="mt-6 font-land-serif text-4xl italic">
                  {data.isPending ? "…" : String(data.totals.wishlists)}
                </p>
              </div>
              <Kpi
                label="Wishes fulfilled"
                value={
                  data.isPending ? "…" : `${data.totals.fulfilled}/${data.totals.wishes}`
                }
                d={160}
              />
              <Kpi
                label="Shared with you"
                value={
                  data.isPending
                    ? "…"
                    : String(data.tabs.all.length - data.tabs.created.length)
                }
                d={220}
              />
            </section>

            {/* Wishlists */}
            <section aria-labelledby="rail-lists" className="l-card rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <h2
                  id="rail-lists"
                  className="font-land-sans text-xl font-medium tracking-tight text-land-text"
                >
                  Wishlists
                </h2>
                <Link
                  href="/wishes"
                  className="-m-3 p-3 text-sm text-land-muted hover:text-land-text"
                >
                  View all
                </Link>
              </div>
              <WishlistTabs
                data={data}
                id="rail"
                className="mt-5"
                skeleton={
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-4">
                    <Skeleton className="h-36" />
                    <Skeleton className="h-36" />
                  </div>
                }
              >
                {(wishlists) => (
                  <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-4">
                    {wishlists.slice(0, 6).map((wishlist) => {
                      const progress = data.progress.byId.get(wishlist.id);
                      return (
                        <Link
                          key={wishlist.id}
                          href={`/wishes/${wishlist.id}`}
                          className="l-lift group rounded-3xl border border-land-border bg-land-elevated p-5"
                        >
                          <div className="flex items-start gap-4">
                            <LineArt
                              kind={artForWishlist(wishlist)}
                              className="size-20 shrink-0 rounded-2xl bg-land-surface ring-1 ring-land-border"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-3">
                                <p className="min-w-0 text-lg font-medium tracking-tight break-words">
                                  {wishlist.title}
                                </p>
                                <ArrowUpRight className="size-4 shrink-0 text-land-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              </div>
                              <WishlistMeta wishlist={wishlist} className="mt-1" />
                            </div>
                          </div>
                          <Bar percent={progress?.percent ?? 0} className="mt-6" />
                          <p className="mt-2 text-xs text-land-muted">
                            {progress
                              ? `${progress.fulfilled} of ${progress.total} wishes fulfilled`
                              : "Loading…"}
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </WishlistTabs>
            </section>
          </div>

          {/* Right column */}
          <div className="min-w-0 space-y-6">
            <ReceivingNudge account={data.account} />
            <section aria-labelledby="rail-activity" className="l-card rounded-3xl p-6">
              <h2
                id="rail-activity"
                className="font-land-sans text-xl font-medium tracking-tight text-land-text"
              >
                Activity
              </h2>
              {data.moneyPending ? (
                <Skeleton className="mt-4 h-40" />
              ) : data.activity.length === 0 ? (
                <EmptyActivity />
              ) : (
                <ul className="mt-2 divide-y divide-land-border">
                  {data.activity.slice(0, 6).map((item) => (
                    <ActivityRow key={`${item.direction}-${item.id}`} item={item} />
                  ))}
                </ul>
              )}
            </section>
            <SignOutButton className="md:hidden" />
          </div>
        </div>
      )}
    </RailShell>
  );
}

function Kpi({ label, value, d }: { label: string; value: string; d: number }) {
  return (
    <div
      className="l-fade-in l-card rounded-3xl p-3 min-[400px]:p-4 sm:p-5"
      style={delay(d)}
    >
      <p className="text-[0.6875rem] tracking-[0.04em] break-words text-land-muted uppercase min-[400px]:tracking-[0.1em] sm:text-xs sm:tracking-[0.16em]">
        {label}
      </p>
      <p className="mt-6 font-land-serif text-4xl italic">{value}</p>
    </div>
  );
}

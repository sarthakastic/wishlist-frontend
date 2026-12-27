"use client";

import {
  ArrowDownLeft,
  ArrowUpRight,
  HandCoins,
  House,
  Landmark,
  LogOut,
  Plus,
  Settings,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore, type ReactNode } from "react";

import type {
  ActivityItem,
  DashboardData,
} from "@/components/dashboard-lime/use-dashboard-data";
import { useLogout } from "@/hooks/mutations/use-logout";
import { formatAmount, formatDate, initials } from "@/lib/format";
import { cn } from "@/lib/utils";

// Building blocks for the acid-lime dashboard

export const DASH_NAV = [
  { href: "/dashboard", label: "Home", icon: House },
  { href: "/wishes", label: "My wishes", icon: Sparkles },
  { href: "/contributions", label: "Contributions", icon: HandCoins },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function LimeAvatar({
  name,
  src,
  className,
}: {
  name: string;
  src?: string | null;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-land-lime text-sm font-semibold text-land-on-lime",
        className,
      )}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- Google avatars, any host
        <img
          src={src}
          alt=""
          referrerPolicy="no-referrer"
          className="size-full object-cover"
        />
      ) : (
        initials(name) || "?"
      )}
    </span>
  );
}

// The visitor's clock is only read in the browser (server snapshot = null), so
// prerendering and hydration agree. Snapshots are stable within the hour / day.
const noSubscribe = () => () => {};
const useHour = () =>
  useSyncExternalStore(
    noSubscribe,
    () => new Date().getHours(),
    () => null,
  );
const useToday = () =>
  useSyncExternalStore(
    noSubscribe,
    () => new Date().toDateString(),
    () => null,
  );

export function Greeting({ name }: { name?: string }) {
  const hour = useHour();
  const part =
    hour === null
      ? "Welcome back"
      : hour < 5
        ? "Up late"
        : hour < 12
          ? "Good morning"
          : hour < 17
            ? "Good afternoon"
            : "Good evening";
  return (
    <span>
      {part}
      {name ? `, ${name.split(" ")[0]}` : ""}
    </span>
  );
}

export function TodayLabel({ className }: { className?: string }) {
  const today = useToday();
  return (
    <span className={className}>
      {today
        ? new Intl.DateTimeFormat("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
          }).format(new Date(today))
        : "Today"}
    </span>
  );
}

/** Thin progress bar; `ink` for use on lime surfaces */
export function Bar({
  percent,
  ink = false,
  className,
}: {
  percent: number;
  ink?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "h-1.5 overflow-hidden rounded-full",
        ink ? "bg-land-on-lime/15" : "bg-land-border",
        className,
      )}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
    >
      <span
        className={cn(
          "block h-full rounded-full transition-[width] duration-1000 ease-out",
          ink ? "bg-land-on-lime" : "bg-land-lime",
        )}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-3xl bg-land-elevated", className)} />;
}

export function NewWishlistLink({
  className,
  children = "New wishlist",
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Link
      href="/wishes/new"
      className={cn(
        "l-btn-shine inline-flex h-11 items-center gap-2 rounded-full bg-land-lime px-5 text-sm font-medium text-land-on-lime transition-colors hover:bg-land-lime-hover",
        className,
      )}
    >
      <Plus className="size-4" />
      {children}
    </Link>
  );
}

export function SignOutButton({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const logout = useLogout();
  return (
    <button
      type="button"
      onClick={() => logout.mutate()}
      disabled={logout.isPending}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 text-sm text-land-muted transition-colors hover:text-land-text",
        compact &&
          "w-[5.25rem] shrink-0 flex-col justify-center gap-1 text-[0.6875rem] font-medium",
        className,
      )}
    >
      <LogOut className={compact ? "size-5" : "size-4"} />
      Sign out
    </button>
  );
}

/** Nudge when the wisher can't receive money yet; nothing once they can. */
export function ReceivingNudge({
  account,
  className,
}: {
  account: DashboardData["account"];
  className?: string;
}) {
  if (account?.canReceive) return null;
  const pending = account?.status === "pending";
  return (
    <Link
      href="/settings#receiving"
      className={cn(
        "group flex items-center gap-4 rounded-3xl border border-land-border p-5 transition-colors hover:border-land-lime",
        className,
      )}
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-land-lime text-land-on-lime">
        <Landmark className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-medium">
          {pending
            ? "Cashfree is verifying your account"
            : "Set up receiving contributions"}
        </span>
        <span className="block text-sm text-land-muted">
          {pending
            ? "Friends can contribute once it's active."
            : "Add a bank account or UPI ID so friends can gift you."}
        </span>
      </span>
      <ArrowUpRight className="size-4 shrink-0 text-land-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

export function ActivityRow({ item }: { item: ActivityItem }) {
  const received = item.direction === "received";
  const who = received ? (item.contributor?.name ?? "Someone") : "You";
  return (
    <li className="flex items-center gap-3 py-3">
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-full",
          received
            ? "bg-land-lime text-land-on-lime"
            : "border border-land-border text-land-muted",
        )}
      >
        {received ? (
          <ArrowDownLeft className="size-4" />
        ) : (
          <ArrowUpRight className="size-4" />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm">
          <span className="font-medium">{who}</span>
          <span className="text-land-muted">
            {" "}
            {received ? "gave towards" : "gave to"}{" "}
          </span>
          {item.wishTitle}
        </span>
        <span className="block truncate text-xs text-land-muted">
          {item.message ? `“${item.message}” · ` : ""}
          {formatDate(item.paidAt ?? item.createdAt)}
        </span>
      </span>
      <span
        className={cn(
          "shrink-0 text-sm font-medium tabular-nums",
          received && "text-land-accent",
        )}
      >
        {received ? "+" : "−"}
        {formatAmount(received ? (item.recipientAmount ?? item.amount) : item.amount)}
      </span>
    </li>
  );
}

export function EmptyActivity() {
  return (
    <p className="py-6 text-sm text-land-muted">
      No gifts yet. Share a wishlist and contributions will show up here.
    </p>
  );
}

export function EmptyWishlists() {
  return (
    <div className="flex flex-col items-start gap-4 rounded-3xl border border-dashed border-land-border p-8">
      <p className="text-lg font-medium">Start your first wishlist</p>
      <p className="max-w-sm text-sm text-land-muted">
        Add what you&apos;d truly love. Friends can gift a wish whole or chip in together.
      </p>
      <NewWishlistLink>Create a wishlist</NewWishlistLink>
    </div>
  );
}

export function ErrorNote({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="rounded-3xl border border-land-border p-8">
      <p className="font-medium">We couldn&apos;t load your dashboard.</p>
      <p className="mt-1 text-sm text-land-muted">
        Check that you&apos;re signed in and the API is running.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 text-sm text-land-accent underline-offset-4 hover:underline"
      >
        Try again
      </button>
    </div>
  );
}

/** Is `href` the page being viewed, or the section it belongs to? */
export function isCurrentPage(pathname: string | null, href: string) {
  return pathname !== null && pathname.startsWith(href);
}

/** Phone-only lime bar of page links; the icon rail takes over from `md` */
export function MobileNavRow({
  pathname,
  className,
}: {
  pathname: string | null;
  className?: string;
}) {
  return (
    <nav
      aria-label="Main"
      className={cn(
        "flex gap-1 rounded-3xl bg-land-lime p-1.5 text-land-on-lime md:hidden",
        className,
      )}
    >
      {DASH_NAV.map((item) => {
        const active = isCurrentPage(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex flex-auto flex-col items-center gap-1 rounded-[1.1rem] px-1 py-2 text-[0.6875rem] font-medium whitespace-nowrap transition-colors",
              active ? "bg-land-on-lime text-land-lime" : "active:bg-land-on-lime/10",
            )}
          >
            <item.icon className="size-5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

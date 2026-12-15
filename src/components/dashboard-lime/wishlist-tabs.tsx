"use client";

import { Eye, Globe, Lock, Sparkles, Users } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { EmptyWishlists, Skeleton } from "@/components/dashboard-lime/parts";
import type {
  DashboardData,
  WishlistTab,
} from "@/components/dashboard-lime/use-dashboard-data";
import { cn } from "@/lib/utils";
import type { WishlistSummary } from "@/types/domain/wishlist";

// The dashboard's wishlists, split into tabs. Each design renders its own cards.

const TABS: { id: WishlistTab; label: string; icon: typeof Users }[] = [
  { id: "all", label: "My wishlists", icon: Users },
  { id: "created", label: "Created by me", icon: Sparkles },
  { id: "viewing", label: "Viewing", icon: Eye },
  { id: "public", label: "Public", icon: Globe },
];

const EMPTY: Record<Exclude<WishlistTab, "all" | "created">, ReactNode> = {
  viewing: (
    <>
      <p className="text-lg font-medium">Nothing to view yet</p>
      <p className="max-w-sm text-sm text-land-muted">
        When a friend shares a wishlist with you as a viewer, it shows up here.
      </p>
    </>
  ),
  public: (
    <>
      <p className="text-lg font-medium">No public wishlists yet</p>
      <p className="max-w-sm text-sm text-land-muted">
        Wishlists anyone can see will appear here.
      </p>
    </>
  ),
};

export function WishlistTabs({
  data,
  id,
  className,
  skeleton = <Skeleton className="h-40" />,
  children,
}: {
  data: DashboardData;
  /** Unique per page, for tab/panel ids */
  id: string;
  className?: string;
  skeleton?: ReactNode;
  children: (wishlists: WishlistSummary[], tab: WishlistTab) => ReactNode;
}) {
  const [tab, setTab] = useState<WishlistTab>("all");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lists = data.tabs[tab];

  // Arrow keys move between tabs (WAI-ARIA tabs pattern)
  function onKeyDown(event: KeyboardEvent, index: number) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + TABS.length) % TABS.length;
    setTab(TABS[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-label="Wishlists"
        className="-mx-1 flex [scrollbar-width:none] gap-2 overflow-x-auto px-1 pb-1 [&::-webkit-scrollbar]:hidden"
      >
        {TABS.map((item, index) => {
          const active = item.id === tab;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${item.id}`}
              aria-selected={active}
              aria-controls={`${id}-panel`}
              tabIndex={active ? 0 : -1}
              onClick={() => setTab(item.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors",
                active
                  ? "border-land-lime bg-land-lime text-land-on-lime"
                  : "border-land-border text-land-muted hover:border-land-text hover:text-land-text",
              )}
            >
              <item.icon className="size-4" />
              {item.label}
              <span
                className={cn(
                  "rounded-full px-1.5 text-xs tabular-nums",
                  active ? "bg-land-on-lime/15" : "bg-land-elevated",
                )}
              >
                {data.isPending ? "·" : data.tabs[item.id].length}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${tab}`}
        className="mt-5"
      >
        {data.isPending ? (
          skeleton
        ) : lists.length > 0 ? (
          children(lists, tab)
        ) : tab === "all" || tab === "created" ? (
          <EmptyWishlists />
        ) : (
          <div className="flex flex-col items-start gap-2 rounded-3xl border border-dashed border-land-border p-8">
            {EMPTY[tab]}
          </div>
        )}
      </div>
    </div>
  );
}

/** "Private · Yours", "Public · Viewer" … for a wishlist card */
export function WishlistMeta({
  wishlist,
  className,
}: {
  wishlist: WishlistSummary;
  className?: string;
}) {
  const role =
    wishlist.yourRole === "owner"
      ? "Yours"
      : wishlist.yourRole === "editor"
        ? "Editor"
        : wishlist.yourRole === "viewer"
          ? "Viewer"
          : "Someone else's";
  return (
    <span className={cn("flex items-center gap-1.5 text-xs text-land-muted", className)}>
      {wishlist.visibility === "public" ? (
        <Globe className="size-3" />
      ) : (
        <Lock className="size-3" />
      )}
      {wishlist.visibility === "public" ? "Public" : "Private"} · {role}
    </span>
  );
}

export function Tagline({ className }: { className?: string }) {
  return (
    <p className={cn("max-w-xl text-land-muted", className)}>
      Create, manage and fulfil wishes for life&apos;s special moments.
    </p>
  );
}

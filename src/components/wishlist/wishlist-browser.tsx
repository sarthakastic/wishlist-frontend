"use client";

import { LayoutGrid, List, Plus, Search, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { CardGridSkeleton } from "@/components/common/loading-state";
import { WishlistActionsMenu } from "@/components/wishlist/wishlist-actions-menu";
import { WishlistCard } from "@/components/wishlist/wishlist-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { useWishesProgressFor } from "@/hooks/queries/use-wishlist-progress";
import { splitWishlists, useWishlists } from "@/hooks/queries/use-wishlists";
import { cn } from "@/lib/utils";

type Scope = "mine" | "others";

// Filter controls in the lime theme: elevated pills, lime focus ring
const FILTER =
  "h-10 rounded-full border-land-border bg-land-elevated text-land-text shadow-none hover:border-land-text focus-visible:border-land-lime focus-visible:ring-land-lime/25";
type VisibilityFilter = "all" | "public" | "private";
type ProgressFilter = "all" | "open" | "complete";

export function WishlistBrowser() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";

  const [scope, setScope] = useState<Scope>("mine");
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [visibility, setVisibility] = useState<VisibilityFilter>("all");
  const [progressFilter, setProgressFilter] = useState<ProgressFilter>("all");

  const userQuery = useCurrentUser();
  const wishlistsQuery = useWishlists();

  const { mine, others } = useMemo(
    () =>
      userQuery.data && wishlistsQuery.data
        ? splitWishlists(wishlistsQuery.data, userQuery.data.id)
        : { mine: [], others: [] },
    [userQuery.data, wishlistsQuery.data],
  );
  const scoped = scope === "mine" ? mine : others;
  const progress = useWishesProgressFor(scoped);

  const filtered = scoped.filter((w) => {
    if (query && !w.title.toLowerCase().includes(query.toLowerCase())) return false;
    if (visibility !== "all" && w.visibility !== visibility) return false;
    if (progressFilter !== "all") {
      const p = progress.byId.get(w.id);
      if (!p) return true;
      const complete = p.total > 0 && p.fulfilled === p.total;
      if (progressFilter === "complete" ? !complete : complete) return false;
    }
    return true;
  });

  function setQuery(value: string) {
    const params = new URLSearchParams(searchParams);
    if (value) params.set("q", value);
    else params.delete("q");
    router.replace(`/wishes${params.size ? `?${params}` : ""}`, { scroll: false });
  }

  const isPending = userQuery.isPending || wishlistsQuery.isPending;
  const error = userQuery.error ?? wishlistsQuery.error;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div role="tablist" aria-label="Wishlists" className="flex flex-wrap gap-2">
          {(
            [
              ["mine", "Created by me", mine.length],
              ["others", "Shared & public", others.length],
            ] as const
          ).map(([value, label, count]) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={scope === value}
              onClick={() => setScope(value)}
              className={cn(
                "flex h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors",
                scope === value
                  ? "border-land-lime bg-land-lime text-land-on-lime"
                  : "border-land-border text-land-muted hover:border-land-text hover:text-land-text",
              )}
            >
              {label}
              <span
                className={cn(
                  "rounded-full px-1.5 text-xs tabular-nums",
                  scope === value ? "bg-land-on-lime/15" : "bg-land-elevated",
                )}
              >
                {wishlistsQuery.data ? count : "·"}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-60">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name"
              aria-label="Search wishlists by name"
              className={cn(FILTER, "w-full pl-9")}
            />
          </div>
          <Select
            value={visibility}
            onValueChange={(v) => setVisibility(v as VisibilityFilter)}
          >
            <SelectTrigger
              className={cn(FILTER, "w-40")}
              aria-label="Filter by visibility"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any visibility</SelectItem>
              <SelectItem value="public">Public</SelectItem>
              <SelectItem value="private">Private</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={progressFilter}
            onValueChange={(v) => setProgressFilter(v as ProgressFilter)}
          >
            <SelectTrigger className={cn(FILTER, "w-40")} aria-label="Filter by status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any status</SelectItem>
              <SelectItem value="open">Wishes open</SelectItem>
              <SelectItem value="complete">All fulfilled</SelectItem>
            </SelectContent>
          </Select>
          <div
            role="radiogroup"
            aria-label="Layout"
            className="hidden h-10 items-center rounded-full border border-land-border bg-land-elevated p-1 sm:flex"
          >
            {(
              [
                ["grid", "Grid view", LayoutGrid],
                ["list", "List view", List],
              ] as const
            ).map(([value, label, Icon]) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={layout === value}
                aria-label={label}
                onClick={() => setLayout(value)}
                className={cn(
                  "grid size-8 place-items-center rounded-full transition-colors",
                  layout === value
                    ? "bg-land-lime text-land-on-lime"
                    : "text-land-muted hover:text-land-text",
                )}
              >
                <Icon className="size-4" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {isPending ? (
        <CardGridSkeleton count={3} />
      ) : error ? (
        <ErrorState
          error={error}
          onRetry={() => {
            void userQuery.refetch();
            void wishlistsQuery.refetch();
          }}
        />
      ) : filtered.length === 0 ? (
        scoped.length === 0 ? (
          <EmptyState
            icon={Sparkles}
            title={scope === "mine" ? "Your first wishlist awaits" : "Nothing shared yet"}
            description={
              scope === "mine"
                ? "Create a wishlist for a wedding, birthday or any moment worth celebrating."
                : "Wishlists you're invited to, and public wishlists, will appear here."
            }
            action={
              scope === "mine" ? (
                <Button asChild>
                  <Link href="/wishes/new">
                    <Plus data-icon="inline-start" />
                    Create a wishlist
                  </Link>
                </Button>
              ) : null
            }
          />
        ) : (
          <EmptyState
            icon={Search}
            title="No matching wishlists"
            description="Try a different name or clear the filters."
          />
        )
      ) : (
        <div
          className={cn(
            layout === "grid"
              ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
              : "flex flex-col gap-4",
          )}
        >
          {filtered.map((wishlist) => (
            <WishlistCard
              key={wishlist.id}
              wishlist={wishlist}
              layout={layout}
              progress={progress.byId.get(wishlist.id)}
              actions={
                <WishlistActionsMenu
                  wishlist={wishlist}
                  role={wishlist.yourRole ?? null}
                />
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useMemo } from "react";

import {
  useMyContributions,
  useReceivedContributions,
  useReceivingAccount,
} from "@/hooks/queries/use-contributions";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { useWishesProgressFor } from "@/hooks/queries/use-wishlist-progress";
import { splitWishlists, useWishlists } from "@/hooks/queries/use-wishlists";
import type { Contribution } from "@/types/domain/contribution";
import type { WishlistSummary } from "@/types/domain/wishlist";

export type ActivityItem = Contribution & { direction: "received" | "given" };

export type WishlistTab = "all" | "created" | "viewing" | "public";

/**
 * Everything the lime dashboard designs show, from the same queries the current
 * dashboard and contributions pages use (shared cache, no extra endpoints).
 */
export function useDashboardData() {
  const userQuery = useCurrentUser();
  const wishlistsQuery = useWishlists();
  const receivedQuery = useReceivedContributions();
  const givenQuery = useMyContributions();
  const accountQuery = useReceivingAccount();

  const { mine, others } = useMemo(() => {
    if (!userQuery.data || !wishlistsQuery.data) return { mine: [], others: [] };
    const split = splitWishlists(wishlistsQuery.data, userQuery.data.id);
    // The backend returns wishlists unordered; newest first by id
    return {
      mine: [...split.mine].sort((a, b) => b.id - a.id),
      others: [...split.others].sort((a, b) => b.id - a.id),
    };
  }, [userQuery.data, wishlistsQuery.data]);

  // The dashboard tabs. "all" = created by me or shared with me (any role)
  const tabs = useMemo<Record<WishlistTab, WishlistSummary[]>>(() => {
    const all = [...mine, ...others].sort((a, b) => b.id - a.id);
    return {
      all: all.filter((w) => w.yourRole),
      created: mine,
      viewing: all.filter((w) => w.yourRole === "viewer"),
      public: all.filter((w) => w.visibility === "public"),
    };
  }, [mine, others]);

  const shown = useMemo(
    () => [...new Map([...tabs.all, ...tabs.public].map((w) => [w.id, w])).values()],
    [tabs],
  );
  const progress = useWishesProgressFor(shown);

  const received = useMemo(() => receivedQuery.data ?? [], [receivedQuery.data]);
  const given = useMemo(
    () => (givenQuery.data ?? []).filter((c) => c.status === "PAID"),
    [givenQuery.data],
  );

  const totals = useMemo(() => {
    let wishes = 0;
    let fulfilled = 0;
    // Totals cover only the wishlists the user created
    mine.forEach((w) => {
      const p = progress.byId.get(w.id);
      if (!p) return;
      wishes += p.total;
      fulfilled += p.fulfilled;
    });
    return {
      wishlists: mine.length,
      wishes,
      fulfilled,
      fulfilledPercent: wishes ? Math.round((fulfilled / wishes) * 100) : 0,
      received: received.reduce((sum, c) => sum + (c.recipientAmount ?? c.amount), 0),
      given: given.reduce((sum, c) => sum + c.amount, 0),
    };
  }, [progress.byId, mine, received, given]);

  // Newest first, money in and out together
  const activity = useMemo<ActivityItem[]>(
    () =>
      [
        ...received.map((c) => ({ ...c, direction: "received" as const })),
        ...given.map((c) => ({ ...c, direction: "given" as const })),
      ].sort((a, b) => (b.paidAt ?? b.createdAt).localeCompare(a.paidAt ?? a.createdAt)),
    [received, given],
  );

  return {
    user: userQuery.data,
    mine,
    others,
    tabs,
    progress,
    totals,
    activity,
    account: accountQuery.data,
    /** The page skeleton: user + wishlists */
    isPending: userQuery.isPending || wishlistsQuery.isPending,
    moneyPending: receivedQuery.isPending || givenQuery.isPending,
    error: userQuery.error ?? wishlistsQuery.error,
    retry: () => void wishlistsQuery.refetch(),
  };
}

export type DashboardData = ReturnType<typeof useDashboardData>;

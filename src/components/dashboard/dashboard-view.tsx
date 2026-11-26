"use client";

import { CalendarHeart, Gift, HandCoins, Plus, Sparkles } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";

import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { CardGridSkeleton } from "@/components/common/loading-state";
import { QuickActionCard } from "@/components/dashboard/quick-action-card";
import { StatsCard } from "@/components/dashboard/stats-card";
import { WelcomeSection } from "@/components/dashboard/welcome-section";
import { WishlistCard } from "@/components/wishlist/wishlist-card";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { useWishesProgressFor } from "@/hooks/queries/use-wishlist-progress";
import { splitWishlists, useWishlists } from "@/hooks/queries/use-wishlists";
import { images } from "@/lib/images";

const QUICK_ACTIONS = [
  {
    title: "Create a wishlist",
    description: "For a wedding, birthday or any moment",
    href: "/wishes/new",
    image: images.wedding,
  },
  {
    title: "Start Secret Santa",
    description: "A festive exchange with your circle",
    href: "/secret-santa",
    image: images.secretSanta,
    comingSoon: true,
  },
  {
    title: "Browse ideas",
    description: "Experiences, homeware and more",
    href: "/saved",
    image: images.travel,
    comingSoon: true,
  },
  {
    title: "Join with a code",
    description: "Open a wishlist someone shared",
    href: "/occasions",
    image: images.giftGold,
    comingSoon: true,
  },
];

export function DashboardView() {
  const userQuery = useCurrentUser();
  const wishlistsQuery = useWishlists();

  const mine = useMemo(
    () =>
      userQuery.data && wishlistsQuery.data
        ? splitWishlists(wishlistsQuery.data, userQuery.data.id).mine
        : [],
    [userQuery.data, wishlistsQuery.data],
  );
  const progress = useWishesProgressFor(mine);

  const fulfilled = [...progress.byId.values()].reduce((sum, p) => sum + p.fulfilled, 0);
  const listsPending = userQuery.isPending || wishlistsQuery.isPending;
  const error = userQuery.error ?? wishlistsQuery.error;
  // The backend returns wishlists unordered; newest first by id
  const recent = [...mine].sort((a, b) => b.id - a.id).slice(0, 3);

  return (
    <div className="space-y-12">
      <WelcomeSection />

      <section aria-label="Overview" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatsCard
          label="Active wishlists"
          value={mine.length}
          icon={Sparkles}
          loading={listsPending}
        />
        <StatsCard
          label="Wishes fulfilled"
          value={fulfilled}
          icon={Gift}
          loading={listsPending || progress.isPending}
        />
        <StatsCard label="Total contributions" icon={HandCoins} comingSoon />
        <StatsCard label="Upcoming occasions" icon={CalendarHeart} comingSoon />
      </section>

      <section aria-labelledby="occasions-heading" className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 id="occasions-heading" className="text-2xl font-medium">
              Your wishlists
            </h2>
            <p className="text-sm text-muted-foreground">
              The most recent ones you&apos;ve created
            </p>
          </div>
          {mine.length > 3 ? (
            <Button asChild variant="link" className="px-0">
              <Link href="/wishes">View all</Link>
            </Button>
          ) : null}
        </div>
        {listsPending ? (
          <CardGridSkeleton />
        ) : error ? (
          <ErrorState error={error} onRetry={() => void wishlistsQuery.refetch()} />
        ) : recent.length === 0 ? (
          <EmptyState
            icon={Sparkles}
            title="Begin your first wishlist"
            description="Tell the people you love what you'd truly cherish."
            action={
              <Button asChild>
                <Link href="/wishes/new">
                  <Plus data-icon="inline-start" />
                  Create a wishlist
                </Link>
              </Button>
            }
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {recent.map((wishlist) => (
              <WishlistCard
                key={wishlist.id}
                wishlist={wishlist}
                progress={progress.byId.get(wishlist.id)}
              />
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="actions-heading" className="space-y-6">
        <h2 id="actions-heading" className="text-2xl font-medium">
          Quick actions
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {QUICK_ACTIONS.map((action) => (
            <QuickActionCard key={action.title} {...action} />
          ))}
        </div>
      </section>
    </div>
  );
}

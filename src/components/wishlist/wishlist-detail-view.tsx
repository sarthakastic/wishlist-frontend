"use client";

import { Landmark, MessageSquareText, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { ComingSoonBadge } from "@/components/common/coming-soon";
import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { ListSkeleton } from "@/components/common/loading-state";
import { CollaboratorsPanel } from "@/components/wishlist/collaborators-panel";
import { ContributionList } from "@/components/wishlist/contribution-list";
import { WishFormDialog } from "@/components/wishlist/wish-form-dialog";
import { WishItemCard } from "@/components/wishlist/wish-item-card";
import { WishlistHeader } from "@/components/wishlist/wishlist-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useWishlistFunding } from "@/hooks/queries/use-contributions";
import { useWishlist } from "@/hooks/queries/use-wishlist";
import { ApiError } from "@/lib/api/api-error";
import { computeProgress, useWishes } from "@/hooks/queries/use-wishes";
import type { WishStatus } from "@/types/domain/wishlist";

type StatusFilter = WishStatus | "all";

export function WishlistDetailView({ wishlistId }: { wishlistId: number }) {
  const wishlistQuery = useWishlist(wishlistId);
  // Always load all wishes (for progress); filter client-side
  const wishesQuery = useWishes(wishlistId);
  const fundingQuery = useWishlistFunding(wishlistId);
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [addOpen, setAddOpen] = useState(false);

  if (!Number.isInteger(wishlistId) || wishlistId <= 0) {
    return <ErrorState error={new ApiError("Not found", 404)} />;
  }
  if (wishlistQuery.isPending) {
    return (
      <div className="space-y-8">
        <Skeleton className="aspect-[16/5] w-full rounded-3xl bg-blush/70" />
        <ListSkeleton rows={3} />
      </div>
    );
  }
  if (wishlistQuery.isError) {
    return (
      <ErrorState error={wishlistQuery.error} onRetry={() => wishlistQuery.refetch()} />
    );
  }

  const wishlist = wishlistQuery.data;
  const canEdit = wishlist.yourRole === "owner" || wishlist.yourRole === "editor";
  const wishes = wishesQuery.data ?? [];
  const progress = wishesQuery.data ? computeProgress(wishesQuery.data) : undefined;
  const visible = filter === "all" ? wishes : wishes.filter((w) => w.status === filter);
  const isOwner = wishlist.yourRole === "owner";
  const funding = fundingQuery.data;
  const paidContributions = funding?.contributions ?? [];

  return (
    <div className="animate-rise space-y-10">
      <WishlistHeader
        wishlist={wishlist}
        progress={progress}
        onAddWish={canEdit ? () => setAddOpen(true) : undefined}
      />

      {isOwner && funding && !funding.receivingEnabled ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-warning-bg px-5 py-4 text-sm text-warning-fg">
          <p className="flex items-start gap-2">
            <Landmark className="mt-0.5 size-4 shrink-0" />
            Set up receiving contributions so friends can pay towards your wishes.
            Cashfree sends the money straight to your bank account.
          </p>
          <Button asChild size="sm" variant="outline">
            <Link href="/settings#receiving">Set up now</Link>
          </Button>
        </div>
      ) : null}

      <Tabs defaultValue="wishes" className="gap-6">
        {/* Wider than a phone: the row scrolls inside itself, not the page */}
        <TabsList
          className="max-w-full [scrollbar-width:none] justify-start overflow-x-auto overflow-y-hidden bg-sand/70 p-1 *:flex-none group-data-horizontal/tabs:h-11 [&::-webkit-scrollbar]:hidden"
          onClick={(event) =>
            (event.target as HTMLElement)
              .closest("[role=tab]")
              ?.scrollIntoView({ block: "nearest", inline: "nearest" })
          }
        >
          <TabsTrigger value="wishes" className="px-4">
            Wishes{wishesQuery.data ? ` · ${wishes.length}` : ""}
          </TabsTrigger>
          <TabsTrigger value="contributions" className="px-4">
            Contributions{funding ? ` · ${paidContributions.length}` : ""}
          </TabsTrigger>
          <TabsTrigger value="collaborators" className="px-4">
            Collaborators · {wishlist.collaborators.length}
          </TabsTrigger>
          <TabsTrigger value="updates" className="px-4">
            Updates
          </TabsTrigger>
        </TabsList>

        <TabsContent value="wishes" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ToggleGroup
              type="single"
              value={filter}
              onValueChange={(v) => v && setFilter(v as StatusFilter)}
              variant="outline"
              aria-label="Filter wishes"
            >
              <ToggleGroupItem value="all" className="px-4">
                All
              </ToggleGroupItem>
              <ToggleGroupItem value="pending" className="px-4">
                Still wished
              </ToggleGroupItem>
              <ToggleGroupItem value="finished" className="px-4">
                Fulfilled
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          {wishesQuery.isPending ? (
            <ListSkeleton rows={3} />
          ) : wishesQuery.isError ? (
            <ErrorState error={wishesQuery.error} onRetry={() => wishesQuery.refetch()} />
          ) : visible.length === 0 ? (
            <EmptyState
              icon={Sparkles}
              title={wishes.length === 0 ? "No wishes yet" : "Nothing here"}
              description={
                wishes.length === 0
                  ? canEdit
                    ? "Add the first thing you'd truly love."
                    : "The owner hasn't added any wishes yet."
                  : "No wishes match this filter."
              }
              action={
                wishes.length === 0 && canEdit ? (
                  <Button onClick={() => setAddOpen(true)}>Add a wish</Button>
                ) : null
              }
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {visible.map((wish) => (
                <WishItemCard
                  key={wish.id}
                  wish={wish}
                  canEdit={canEdit}
                  contributions={{
                    funding: funding?.byWishId.get(wish.id),
                    receivingEnabled: funding?.receivingEnabled ?? false,
                    commissionPercent: funding?.commissionPercent ?? 0,
                    isOwner,
                  }}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="contributions">
          {fundingQuery.isPending ? (
            <ListSkeleton rows={3} />
          ) : fundingQuery.isError ? (
            <ErrorState
              error={fundingQuery.error}
              onRetry={() => fundingQuery.refetch()}
            />
          ) : (
            <ContributionList
              contributions={paidContributions}
              showWish
              asRecipient={isOwner}
              emptyTitle="No contributions yet"
              emptyDescription={
                isOwner
                  ? "When friends contribute towards your wishes, you'll see it here."
                  : "Be the first to contribute towards one of these wishes."
              }
            />
          )}
        </TabsContent>

        <TabsContent value="collaborators">
          <CollaboratorsPanel wishlist={wishlist} />
        </TabsContent>

        <TabsContent value="updates">
          <EmptyState
            icon={MessageSquareText}
            title="Updates and thank-you notes"
            description="Share news about the occasion and thank the people who fulfilled your wishes."
            action={<ComingSoonBadge />}
          />
        </TabsContent>
      </Tabs>

      {canEdit ? (
        <WishFormDialog
          wishlistId={wishlistId}
          open={addOpen}
          onOpenChange={setAddOpen}
        />
      ) : null}
    </div>
  );
}

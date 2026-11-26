"use client";

import { MessageSquareText, Sparkles } from "lucide-react";
import { useState } from "react";

import { ComingSoonBadge } from "@/components/common/coming-soon";
import { EmptyState } from "@/components/common/empty-state";
import { ErrorState } from "@/components/common/error-state";
import { ListSkeleton } from "@/components/common/loading-state";
import { CollaboratorsPanel } from "@/components/wishlist/collaborators-panel";
import { WishFormDialog } from "@/components/wishlist/wish-form-dialog";
import { WishItemCard } from "@/components/wishlist/wish-item-card";
import { WishlistHeader } from "@/components/wishlist/wishlist-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useWishlist } from "@/hooks/queries/use-wishlist";
import { ApiError } from "@/lib/api/api-error";
import { computeProgress, useWishes } from "@/hooks/queries/use-wishes";
import type { WishStatus } from "@/types/domain/wishlist";

type StatusFilter = WishStatus | "all";

export function WishlistDetailView({ wishlistId }: { wishlistId: number }) {
  const wishlistQuery = useWishlist(wishlistId);
  // Always load all wishes (for progress); filter client-side
  const wishesQuery = useWishes(wishlistId);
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

  return (
    <div className="animate-rise space-y-10">
      <WishlistHeader
        wishlist={wishlist}
        progress={progress}
        onAddWish={canEdit ? () => setAddOpen(true) : undefined}
      />

      <Tabs defaultValue="wishes" className="gap-6">
        <TabsList className="h-11 bg-sand/70 p-1">
          <TabsTrigger value="wishes" className="px-4">
            Wishes{wishesQuery.data ? ` · ${wishes.length}` : ""}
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
                <WishItemCard key={wish.id} wish={wish} canEdit={canEdit} />
              ))}
            </div>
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

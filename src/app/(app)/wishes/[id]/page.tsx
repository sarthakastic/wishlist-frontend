import type { Metadata } from "next";
import { Suspense } from "react";

import { ListSkeleton } from "@/components/common/loading-state";
import { WishlistDetailView } from "@/components/wishlist/wishlist-detail-view";

export const metadata: Metadata = { title: "Wishlist" };

export default function WishlistPage({ params }: PageProps<"/wishes/[id]">) {
  return (
    <Suspense fallback={<ListSkeleton rows={3} />}>
      {params.then(({ id }) => (
        <WishlistDetailView wishlistId={Number(id)} />
      ))}
    </Suspense>
  );
}

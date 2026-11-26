import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { wishlistService } from "@/services/wishlist.service";
import type { WishlistSummary } from "@/types/domain/wishlist";

/**
 * Everything the backend lists: my wishlists, ones I collaborate on and every
 * public wishlist. Use `splitWishlists` to separate mine from the rest.
 */
export function useWishlists() {
  return useQuery({
    queryKey: queryKeys.wishlists.list(),
    queryFn: wishlistService.list,
  });
}

export function splitWishlists(wishlists: WishlistSummary[], userId: number) {
  return {
    mine: wishlists.filter((w) => w.ownerId === userId),
    others: wishlists.filter((w) => w.ownerId !== userId),
  };
}

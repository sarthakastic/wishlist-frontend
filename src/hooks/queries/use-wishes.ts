import { useQueries, useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { wishService } from "@/services/wish.service";
import type { Wish, WishlistProgress, WishStatus } from "@/types/domain/wishlist";

export function useWishes(wishlistId: number, status?: WishStatus) {
  return useQuery({
    queryKey: queryKeys.wishlists.wishes(wishlistId, status),
    queryFn: () => wishService.list(wishlistId, status),
    enabled: Number.isInteger(wishlistId) && wishlistId > 0,
  });
}

export function computeProgress(wishes: Wish[]): WishlistProgress {
  const total = wishes.length;
  const fulfilled = wishes.filter((w) => w.status === "finished").length;
  return { total, fulfilled, percent: total ? Math.round((fulfilled / total) * 100) : 0 };
}

/**
 * Progress for many wishlists at once. The backend has no aggregate endpoint,
 * so this loads each list's wishes (shared cache with the detail page).
 */
export function useWishlistsProgress(wishlistIds: number[]) {
  return useQueries({
    queries: wishlistIds.map((id) => ({
      queryKey: queryKeys.wishlists.wishes(id),
      queryFn: () => wishService.list(id),
    })),
    combine: (results) => {
      const byId = new Map<number, WishlistProgress>();
      results.forEach((result, index) => {
        if (result.data) byId.set(wishlistIds[index], computeProgress(result.data));
      });
      return { byId, isPending: results.some((r) => r.isPending) };
    },
  });
}

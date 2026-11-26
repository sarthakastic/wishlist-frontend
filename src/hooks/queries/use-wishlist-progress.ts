import { useWishlistsProgress } from "@/hooks/queries/use-wishes";
import type { WishlistSummary } from "@/types/domain/wishlist";

/** Progress for the wishlists currently on screen. */
export function useWishesProgressFor(wishlists: WishlistSummary[]) {
  return useWishlistsProgress(wishlists.map((w) => w.id));
}

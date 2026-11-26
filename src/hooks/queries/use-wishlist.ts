import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { wishlistService } from "@/services/wishlist.service";

export function useWishlist(id: number) {
  return useQuery({
    queryKey: queryKeys.wishlists.detail(id),
    queryFn: () => wishlistService.get(id),
    enabled: Number.isInteger(id) && id > 0,
  });
}

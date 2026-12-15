import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import {
  contributionService,
  receivingAccountService,
} from "@/services/contribution.service";

export function useReceivingAccount() {
  return useQuery({
    queryKey: queryKeys.receivingAccount,
    queryFn: receivingAccountService.get,
  });
}

/** Raised / remaining per wish, and the wishlist's paid contributions */
export function useWishlistFunding(wishlistId: number) {
  return useQuery({
    queryKey: queryKeys.wishlists.funding(wishlistId),
    queryFn: () => contributionService.wishlistFunding(wishlistId),
    enabled: Number.isInteger(wishlistId) && wishlistId > 0,
  });
}

export function useMyContributions() {
  return useQuery({
    queryKey: queryKeys.contributions.mine(),
    queryFn: contributionService.listMine,
  });
}

export function useReceivedContributions() {
  return useQuery({
    queryKey: queryKeys.contributions.received(),
    queryFn: contributionService.listReceived,
  });
}

const POLL_MS = 3_000;
const POLL_FOR_MS = 2 * 60_000;

/**
 * One contribution. While it's unpaid, polls the backend (which asks Cashfree)
 * for a couple of minutes after checkout, since confirmation can lag a little.
 */
export function useContribution(id: number, pollSince: number | null) {
  return useQuery({
    queryKey: queryKeys.contributions.detail(id),
    queryFn: () => contributionService.get(id),
    enabled: Number.isInteger(id) && id > 0,
    refetchInterval: (query) =>
      query.state.data?.status === "CREATED" &&
      pollSince !== null &&
      Date.now() - pollSince < POLL_FOR_MS
        ? POLL_MS
        : false,
  });
}

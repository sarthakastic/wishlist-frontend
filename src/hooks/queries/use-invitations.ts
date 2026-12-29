import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { invitationService } from "@/services/invitation.service";

/** Invites to this wishlist that aren't accepted yet; only its owner may ask */
export function useSentInvitations(wishlistId: number, enabled: boolean) {
  return useQuery({
    queryKey: queryKeys.wishlists.invitations(wishlistId),
    queryFn: () => invitationService.listSent(wishlistId),
    enabled,
  });
}

export function useReceivedInvitations() {
  return useQuery({
    queryKey: queryKeys.receivedInvitations,
    queryFn: invitationService.listReceived,
  });
}

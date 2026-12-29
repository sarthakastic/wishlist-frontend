import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { queryKeys } from "@/lib/query-keys";
import { invitationService } from "@/services/invitation.service";
import type { CollaboratorRole } from "@/types/domain/wishlist";

export function useSendInvitation(wishlistId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: { email: string; role: CollaboratorRole }) =>
      invitationService.send(wishlistId, input),
    onSuccess: (emailStatus, { email }) => {
      if (emailStatus === "sent") toast.success(`Invite sent to ${email}`);
      else if (emailStatus === "failed")
        toast.warning(
          `The invite is ready, but we couldn't email ${email}. Ask them to sign in to Wisho with that address.`,
        );
      else
        toast.success("The invite is ready", {
          description: `No new email was sent. Ask them to sign in to Wisho as ${email} to accept.`,
        });
    },
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.wishlists.invitations(wishlistId),
        }),
        // They may have accepted in the meantime
        queryClient.invalidateQueries({
          queryKey: queryKeys.wishlists.detail(wishlistId),
        }),
      ]),
  });
}

export function useCancelInvitation(wishlistId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (invitationId: number) =>
      invitationService.cancel(wishlistId, invitationId),
    onSuccess: () => toast.success("Invite removed"),
    onError: (error) => toast.error(error.message),
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.wishlists.invitations(wishlistId),
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.wishlists.detail(wishlistId),
        }),
      ]),
  });
}

export function useAnswerInvitation() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async ({ id, accept }: { id: number; accept: boolean }) => {
      if (accept) return invitationService.accept(id);
      await invitationService.decline(id);
      return null;
    },
    onSuccess: (wishlistId) => {
      if (wishlistId === null) {
        toast.success("Invite declined");
        return;
      }
      toast.success("You've joined the wishlist");
      router.push(`/wishes/${wishlistId}`);
    },
    onError: (error) => toast.error(error.message),
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.receivedInvitations }),
        queryClient.invalidateQueries({ queryKey: queryKeys.wishlists.all }),
      ]),
  });
}

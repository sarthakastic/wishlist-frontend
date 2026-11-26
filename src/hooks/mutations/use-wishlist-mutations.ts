import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { ApiError } from "@/lib/api/api-error";
import { queryKeys } from "@/lib/query-keys";
import { wishService, type CreateWishInput } from "@/services/wish.service";
import {
  wishlistService,
  type CreateWishlistInput,
  type UpdateWishlistInput,
} from "@/services/wishlist.service";
import type { CollaboratorRole, WishlistSummary } from "@/types/domain/wishlist";

export interface PublishWishlistInput extends CreateWishlistInput {
  wishes: CreateWishInput[];
}

export interface PublishWishlistResult {
  wishlist: WishlistSummary;
  failedWishes: { title: string; error: ApiError }[];
}

/**
 * Creates the wishlist, then its wishes one by one. The backend has no bulk
 * endpoint, so a failed wish is reported rather than undoing the wishlist.
 */
export function usePublishWishlist() {
  const queryClient = useQueryClient();

  return useMutation<PublishWishlistResult, ApiError, PublishWishlistInput>({
    mutationFn: async ({ wishes, ...wishlistInput }) => {
      const wishlist = await wishlistService.create(wishlistInput);
      const failedWishes: PublishWishlistResult["failedWishes"] = [];
      for (const wish of wishes) {
        try {
          await wishService.create(wishlist.id, wish);
        } catch (error) {
          failedWishes.push({
            title: wish.title,
            error: error instanceof ApiError ? error : new ApiError("Failed", -1),
          });
        }
      }
      return { wishlist, failedWishes };
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.wishlists.all }),
  });
}

export function useUpdateWishlist(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateWishlistInput) => wishlistService.update(id, input),
    onSuccess: () => {
      toast.success("Wishlist updated");
      return Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.wishlists.detail(id) }),
        queryClient.invalidateQueries({ queryKey: queryKeys.wishlists.list() }),
      ]);
    },
  });
}

export function useDeleteWishlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => wishlistService.remove(id),
    onSuccess: (_data, id) => {
      toast.success("Wishlist deleted");
      queryClient.removeQueries({ queryKey: queryKeys.wishlists.detail(id) });
      queryClient.removeQueries({ queryKey: queryKeys.wishlists.wishesRoot(id) });
      return queryClient.invalidateQueries({ queryKey: queryKeys.wishlists.list() });
    },
    onError: (error) => toast.error(error.message),
  });
}

export function useAddCollaborator(wishlistId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: { email: string; role: CollaboratorRole }) =>
      wishlistService.addCollaborator(wishlistId, input),
    onSuccess: () => {
      toast.success("Collaborator added");
      return queryClient.invalidateQueries({
        queryKey: queryKeys.wishlists.detail(wishlistId),
      });
    },
  });
}

export function useRemoveCollaborator(wishlistId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: number) =>
      wishlistService.removeCollaborator(wishlistId, userId),
    onSuccess: () => {
      toast.success("Collaborator removed");
      return queryClient.invalidateQueries({
        queryKey: queryKeys.wishlists.detail(wishlistId),
      });
    },
    onError: (error) => toast.error(error.message),
  });
}

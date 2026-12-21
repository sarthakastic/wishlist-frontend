import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { queryKeys } from "@/lib/query-keys";
import {
  wishService,
  type CreateWishInput,
  type UpdateWishInput,
} from "@/services/wish.service";
import type { Wish, WishStatus } from "@/types/domain/wishlist";

function useInvalidateWishes(wishlistId: number) {
  const queryClient = useQueryClient();
  // Covers every status filter of this wishlist's wishes
  return () =>
    queryClient.invalidateQueries({
      queryKey: queryKeys.wishlists.wishesRoot(wishlistId),
    });
}

export function useCreateWish(wishlistId: number) {
  const invalidate = useInvalidateWishes(wishlistId);

  return useMutation({
    mutationFn: (input: CreateWishInput) => wishService.create(wishlistId, input),
    onSuccess: () => {
      toast.success("Wish added");
      return invalidate();
    },
  });
}

export function useUpdateWish(wishlistId: number) {
  const invalidate = useInvalidateWishes(wishlistId);

  return useMutation({
    mutationFn: ({ wishId, input }: { wishId: number; input: UpdateWishInput }) =>
      wishService.update(wishlistId, wishId, input),
    onSuccess: () => {
      toast.success("Wish updated");
      return invalidate();
    },
  });
}

/** Optimistic: fulfilment toggles should feel instant. Rolls back on error. */
export function useSetWishStatus(wishlistId: number) {
  const queryClient = useQueryClient();
  const listKey = queryKeys.wishlists.wishes(wishlistId);

  return useMutation({
    mutationFn: ({ wishId, status }: { wishId: number; status: WishStatus }) =>
      wishService.update(wishlistId, wishId, { status }),
    onMutate: async ({ wishId, status }) => {
      await queryClient.cancelQueries({ queryKey: listKey });
      const previous = queryClient.getQueryData<Wish[]>(listKey);
      queryClient.setQueryData<Wish[]>(listKey, (wishes) =>
        wishes?.map((w) => (w.id === wishId ? { ...w, status } : w)),
      );
      return { previous };
    },
    onError: (error, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(listKey, context.previous);
      toast.error(error.message);
    },
    onSuccess: (wish) =>
      toast.success(
        wish.status === "finished" ? "Marked as fulfilled" : "Marked as pending",
      ),
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.wishlists.wishesRoot(wishlistId),
      }),
  });
}

export function useDeleteWish(wishlistId: number) {
  const invalidate = useInvalidateWishes(wishlistId);

  return useMutation({
    mutationFn: (wishId: number) => wishService.remove(wishlistId, wishId),
    onSuccess: () => {
      toast.success("Wish removed");
      return invalidate();
    },
    onError: (error) => toast.error(error.message),
  });
}

/** Reserve a wish to gift in person, or release it. Refreshes wishes and funding. */
export function useWishReservation(wishlistId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ wishId, reserve }: { wishId: number; reserve: boolean }) =>
      reserve
        ? wishService.reserve(wishlistId, wishId)
        : wishService.release(wishlistId, wishId),
    onSuccess: (wish) =>
      toast.success(
        wish.reservation
          ? "Reserved. It's yours to gift in person."
          : "Reservation released",
      ),
    onError: (error) => toast.error(error.message),
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.wishlists.wishesRoot(wishlistId),
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.wishlists.funding(wishlistId),
        }),
      ]),
  });
}

import type { WishStatus } from "@/types/domain/wishlist";

/** Query key factories: invalidating a parent key refreshes everything under it. */
export const queryKeys = {
  currentUser: ["current-user"] as const,

  wishlists: {
    all: ["wishlists"] as const,
    list: () => [...queryKeys.wishlists.all, "list"] as const,
    detail: (id: number) => [...queryKeys.wishlists.all, "detail", id] as const,
    wishes: (id: number, status?: WishStatus) =>
      [...queryKeys.wishlists.all, "wishes", id, status ?? "all"] as const,
    wishesRoot: (id: number) => [...queryKeys.wishlists.all, "wishes", id] as const,
    invitations: (id: number) => [...queryKeys.wishlists.all, "invitations", id] as const,
    funding: (id: number) => [...queryKeys.wishlists.all, "funding", id] as const,
  },

  /** Wishlist invites waiting for the signed-in person */
  receivedInvitations: ["received-invitations"] as const,

  receivingAccount: ["receiving-account"] as const,

  contributions: {
    all: ["contributions"] as const,
    mine: () => [...queryKeys.contributions.all, "mine"] as const,
    received: () => [...queryKeys.contributions.all, "received"] as const,
    detail: (id: number) => [...queryKeys.contributions.all, "detail", id] as const,
  },
};

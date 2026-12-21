// Frontend domain model. Backend "workspaces" are Wisho wishlists, backend
// "items" are wishes and backend "contributors" are collaborators.

export type Visibility = "public" | "private";

/** Line-art icons a wishlist can show; mirrors the backend's WISHLIST_ICONS */
export const WISHLIST_ICONS = [
  "gift",
  "rings",
  "cake",
  "glasses",
  "house",
  "balloons",
  "cap",
  "tree",
] as const;
export type WishlistIcon = (typeof WISHLIST_ICONS)[number];
export type WishlistRole = "owner" | "editor" | "viewer";
export type CollaboratorRole = Exclude<WishlistRole, "owner">;
export type WishStatus = "pending" | "finished";

export interface WishlistSummary {
  id: number;
  title: string;
  visibility: Visibility;
  ownerId: number;
  createdAt: string | null;
  /** Chosen icon; null shows a default picked by id */
  icon: WishlistIcon | null;
  /** From the list endpoint; null when only visible because it's public */
  yourRole?: WishlistRole | null;
}

export interface Collaborator {
  userId: number;
  name: string | null;
  email: string;
  role: WishlistRole;
}

export interface WishlistDetail extends WishlistSummary {
  yourRole: WishlistRole | null;
  collaborators: Collaborator[];
}

/** A gifter will give this wish in person, so no one can pay towards it meanwhile */
export interface WishReservation {
  byYou: boolean;
  /** ISO date-time when the reservation lapses */
  until: string;
}

export interface Wish {
  id: number;
  wishlistId: number;
  title: string;
  amount: number;
  url: string | null;
  status: WishStatus;
  reservation: WishReservation | null;
}

export interface WishlistProgress {
  total: number;
  fulfilled: number;
  /** 0–100 */
  percent: number;
}

// Frontend domain model. Backend "workspaces" are Wisho wishlists, backend
// "items" are wishes and backend "contributors" are collaborators.

export type Visibility = "public" | "private";
export type WishlistRole = "owner" | "editor" | "viewer";
export type CollaboratorRole = Exclude<WishlistRole, "owner">;
export type WishStatus = "pending" | "finished";

export interface WishlistSummary {
  id: number;
  title: string;
  visibility: Visibility;
  ownerId: number;
  createdAt: string | null;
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

export interface Wish {
  id: number;
  wishlistId: number;
  title: string;
  amount: number;
  url: string | null;
  status: WishStatus;
}

export interface WishlistProgress {
  total: number;
  fulfilled: number;
  /** 0–100 */
  percent: number;
}

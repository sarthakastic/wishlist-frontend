import { apiClient } from "@/lib/api/axios";
import { endpoints } from "@/lib/api/endpoints";
import type {
  ApiItem,
  ApiItemCreateRequest,
  ApiItemListResponse,
  ApiItemMutationResponse,
  ApiItemUpdateRequest,
} from "@/types/api/item";
import type { Wish, WishStatus } from "@/types/domain/wishlist";

// Backend "items" are Wisho wishes.

function toWish(item: ApiItem): Wish {
  return {
    id: item.id,
    wishlistId: item.workspace_id,
    title: item.name,
    amount: Number(item.amount),
    url: item.url,
    status: item.status,
    reservation: item.reservation
      ? { byYou: item.reservation.by_you, until: item.reservation.until }
      : null,
  };
}

export interface CreateWishInput {
  title: string;
  amount: number;
  url?: string | null;
  status?: WishStatus;
}

export interface UpdateWishInput {
  title?: string;
  amount?: number;
  /** `null` removes the link */
  url?: string | null;
  status?: WishStatus;
}

export const wishService = {
  async list(wishlistId: number, status?: WishStatus): Promise<Wish[]> {
    const { data } = await apiClient.get<ApiItemListResponse>(
      endpoints.workspaces.items(wishlistId),
      { params: status ? { status } : undefined },
    );
    return data.items.map(toWish);
  },

  async create(wishlistId: number, input: CreateWishInput): Promise<Wish> {
    const body: ApiItemCreateRequest = {
      name: input.title,
      amount: input.amount,
      url: input.url || null,
      status: input.status ?? "pending",
    };
    const { data } = await apiClient.post<ApiItemMutationResponse>(
      endpoints.workspaces.items(wishlistId),
      body,
    );
    return toWish(data.item);
  },

  async update(
    wishlistId: number,
    wishId: number,
    input: UpdateWishInput,
  ): Promise<Wish> {
    const body: ApiItemUpdateRequest = {};
    if (input.title !== undefined) body.name = input.title;
    if (input.amount !== undefined) body.amount = input.amount;
    if (input.url !== undefined) body.url = input.url || null;
    if (input.status !== undefined) body.status = input.status;
    const { data } = await apiClient.put<ApiItemMutationResponse>(
      endpoints.workspaces.item(wishlistId, wishId),
      body,
    );
    return toWish(data.item);
  },

  /** Reserve a wish to give it in person */
  async reserve(wishlistId: number, wishId: number): Promise<Wish> {
    const { data } = await apiClient.post<ApiItemMutationResponse>(
      endpoints.workspaces.itemReservation(wishlistId, wishId),
    );
    return toWish(data.item);
  },

  /** Release a reservation (the gifter who made it, or the wishlist owner) */
  async release(wishlistId: number, wishId: number): Promise<Wish> {
    const { data } = await apiClient.delete<ApiItemMutationResponse>(
      endpoints.workspaces.itemReservation(wishlistId, wishId),
    );
    return toWish(data.item);
  },

  async remove(wishlistId: number, wishId: number): Promise<void> {
    await apiClient.delete(endpoints.workspaces.item(wishlistId, wishId));
  },
};

export type ApiItemStatus = "pending" | "finished";

/** Set while a gifter has reserved the wish to give it in person; never says who */
export interface ApiItemReservation {
  /** true when the signed-in user is the one who reserved it */
  by_you: boolean;
  /** ISO date-time when the reservation lapses */
  until: string;
}

export interface ApiItem {
  id: number;
  workspace_id: number;
  name: string;
  amount: number;
  url: string | null;
  status: ApiItemStatus;
  reservation: ApiItemReservation | null;
}

export interface ApiItemListResponse {
  count: number;
  items: ApiItem[];
}

export interface ApiItemMutationResponse {
  message: string;
  item: ApiItem;
}

export interface ApiItemCreateRequest {
  name: string;
  amount: number;
  url?: string | null;
  status?: ApiItemStatus;
}

/** Omit a field to keep it; `url: null` clears the link. */
export interface ApiItemUpdateRequest {
  name?: string;
  amount?: number;
  url?: string | null;
  status?: ApiItemStatus;
}

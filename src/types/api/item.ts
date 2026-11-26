export type ApiItemStatus = "pending" | "finished";

export interface ApiItem {
  id: number;
  workspace_id: number;
  name: string;
  amount: number;
  url: string | null;
  status: ApiItemStatus;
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

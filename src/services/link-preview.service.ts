import { apiClient } from "@/lib/api/axios";
import { endpoints } from "@/lib/api/endpoints";
import type { ApiLinkPreview } from "@/types/api/link-preview";

export interface LinkPreview {
  title: string | null;
  /** As typed into the amount field, e.g. "24999" */
  amount: string | null;
  shop: string;
  /** The shop's page couldn't be read; the name comes from the address itself */
  fromLinkOnly: boolean;
}

export const linkPreviewService = {
  /** Name and price from a product page. Saves nothing. */
  async read(url: string): Promise<LinkPreview> {
    const { data } = await apiClient.post<ApiLinkPreview>(endpoints.linkPreview, { url });
    return {
      title: data.name,
      amount: data.amount === null ? null : String(Number(data.amount)),
      shop: data.shop,
      fromLinkOnly: data.source === "link",
    };
  },
};

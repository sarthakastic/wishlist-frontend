import { apiClient } from "@/lib/api/axios";
import { endpoints } from "@/lib/api/endpoints";
import type {
  ApiContributorAddRequest,
  ApiContributorAddResponse,
  ApiWorkspaceCreateRequest,
  ApiWorkspaceDetail,
  ApiWorkspaceListResponse,
  ApiWorkspaceMutationResponse,
  ApiWorkspaceSummary,
  ApiWorkspaceUpdateRequest,
} from "@/types/api/workspace";
import {
  WISHLIST_ICONS,
  type CollaboratorRole,
  type Visibility,
  type WishlistDetail,
  type WishlistIcon,
  type WishlistSummary,
} from "@/types/domain/wishlist";

// An icon this frontend doesn't know yet falls back to the default
function toIcon(icon: string | null | undefined): WishlistIcon | null {
  return WISHLIST_ICONS.find((known) => known === icon) ?? null;
}

// Backend "workspaces" are Wisho wishlists.

function toSummary(w: ApiWorkspaceSummary): WishlistSummary {
  return {
    id: w.id,
    title: w.name,
    visibility: w.visibility,
    ownerId: w.owner_id,
    createdAt: w.created_at ?? null,
    icon: toIcon(w.icon),
  };
}

function toDetail(w: ApiWorkspaceDetail): WishlistDetail {
  return {
    ...toSummary(w),
    yourRole: w.your_role,
    collaborators: w.contributors.map((c) => ({
      userId: c.user_id,
      name: c.name,
      email: c.email,
      role: c.role,
    })),
  };
}

export interface CreateWishlistInput {
  title: string;
  visibility: Visibility;
  icon: WishlistIcon | null;
  collaboratorEmails: string[];
}

export interface UpdateWishlistInput {
  title?: string;
  visibility?: Visibility;
  /** null goes back to the default */
  icon?: WishlistIcon | null;
}

export const wishlistService = {
  /** Wishlists the user owns or collaborates on, plus every public wishlist. */
  async list(): Promise<WishlistSummary[]> {
    const { data } = await apiClient.get<ApiWorkspaceListResponse>(
      endpoints.workspaces.list,
    );
    return data.workspaces.map((w) => ({ ...toSummary(w), yourRole: w.your_role }));
  },

  async get(id: number): Promise<WishlistDetail> {
    const { data } = await apiClient.get<ApiWorkspaceDetail>(
      endpoints.workspaces.detail(id),
    );
    return toDetail(data);
  },

  async create(input: CreateWishlistInput): Promise<WishlistSummary> {
    const body: ApiWorkspaceCreateRequest = {
      name: input.title,
      visibility: input.visibility,
      icon: input.icon,
      contributor_emails: input.collaboratorEmails,
    };
    const { data } = await apiClient.post<ApiWorkspaceMutationResponse>(
      endpoints.workspaces.list,
      body,
    );
    return toSummary(data.workspace);
  },

  async update(id: number, input: UpdateWishlistInput): Promise<WishlistSummary> {
    const body: ApiWorkspaceUpdateRequest = {};
    if (input.title !== undefined) body.name = input.title;
    if (input.visibility !== undefined) body.visibility = input.visibility;
    if (input.icon !== undefined) body.icon = input.icon;
    const { data } = await apiClient.put<ApiWorkspaceMutationResponse>(
      endpoints.workspaces.detail(id),
      body,
    );
    return toSummary(data.workspace);
  },

  async remove(id: number): Promise<void> {
    await apiClient.delete(endpoints.workspaces.detail(id));
  },

  async addCollaborator(
    id: number,
    input: { email: string; role: CollaboratorRole },
  ): Promise<void> {
    const body: ApiContributorAddRequest = { email: input.email, role: input.role };
    await apiClient.post<ApiContributorAddResponse>(
      endpoints.workspaces.contributors(id),
      body,
    );
  },

  async removeCollaborator(id: number, userId: number): Promise<void> {
    await apiClient.delete(endpoints.workspaces.contributor(id, userId));
  },
};

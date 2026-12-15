export type ApiVisibility = "public" | "private";
export type ApiWorkspaceRole = "owner" | "editor" | "viewer";
export type ApiCollaboratorRole = Exclude<ApiWorkspaceRole, "owner">;

export interface ApiWorkspaceSummary {
  id: number;
  name: string;
  visibility: ApiVisibility;
  owner_id: number;
  created_at?: string | null;
  icon?: string | null;
}

export interface ApiWorkspaceListResponse {
  count: number;
  /** your_role is null when the wishlist is listed only because it's public */
  workspaces: (Required<ApiWorkspaceSummary> & { your_role: ApiWorkspaceRole | null })[];
}

export interface ApiWorkspaceMember {
  user_id: number;
  name: string | null;
  email: string;
  role: ApiWorkspaceRole;
}

export interface ApiWorkspaceDetail extends Required<ApiWorkspaceSummary> {
  your_role: ApiWorkspaceRole | null;
  contributors: ApiWorkspaceMember[];
}

export interface ApiWorkspaceMutationResponse {
  message: string;
  workspace: ApiWorkspaceSummary;
}

export interface ApiWorkspaceCreateRequest {
  name: string;
  visibility?: ApiVisibility;
  icon?: string | null;
  contributor_emails?: string[];
}

export interface ApiWorkspaceUpdateRequest {
  name?: string;
  visibility?: ApiVisibility;
  icon?: string | null;
}

export interface ApiContributorAddRequest {
  email: string;
  role?: ApiCollaboratorRole;
}

export interface ApiContributorAddResponse {
  message: string;
  contributor: { user_id: number; email: string; role: ApiCollaboratorRole };
}

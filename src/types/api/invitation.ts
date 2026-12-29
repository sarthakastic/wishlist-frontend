import type { ApiCollaboratorRole } from "@/types/api/workspace";

/** An invitation as the wishlist's owner sees it */
export interface ApiSentInvitation {
  id: number;
  email: string;
  role: ApiCollaboratorRole;
  status: "pending" | "declined" | "expired";
  sent_at: string;
  expires_at: string;
}

/** An invitation waiting for the signed-in person's answer */
export interface ApiReceivedInvitation {
  id: number;
  workspace_name: string;
  invited_by: string | null;
  role: ApiCollaboratorRole;
  expires_at: string;
}

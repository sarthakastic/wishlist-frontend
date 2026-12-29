import { apiClient } from "@/lib/api/axios";
import { endpoints } from "@/lib/api/endpoints";
import type { ApiReceivedInvitation, ApiSentInvitation } from "@/types/api/invitation";
import type { CollaboratorRole } from "@/types/domain/wishlist";

export type SentInvitation = Pick<ApiSentInvitation, "id" | "email" | "role" | "status">;

export interface ReceivedInvitation {
  id: number;
  wishlistTitle: string;
  invitedBy: string;
  role: CollaboratorRole;
}

/** "skipped": email is switched off, or they were already emailed today */
export type InviteEmailStatus = "sent" | "failed" | "skipped";

export const invitationService = {
  /** Invites someone, or renews their invite. They join once they accept. */
  async send(
    wishlistId: number,
    input: { email: string; role: CollaboratorRole },
  ): Promise<InviteEmailStatus> {
    const { data } = await apiClient.post<{ email_status: InviteEmailStatus }>(
      endpoints.workspaces.contributors(wishlistId),
      input,
    );
    return data.email_status;
  },

  /** Invites to a wishlist that aren't accepted yet (owner only) */
  async listSent(wishlistId: number): Promise<SentInvitation[]> {
    const { data } = await apiClient.get<{ invitations: ApiSentInvitation[] }>(
      endpoints.workspaces.invitations(wishlistId),
    );
    return data.invitations;
  },

  async cancel(wishlistId: number, invitationId: number): Promise<void> {
    await apiClient.delete(endpoints.workspaces.invitation(wishlistId, invitationId));
  },

  /** Invites waiting for the signed-in person's answer */
  async listReceived(): Promise<ReceivedInvitation[]> {
    const { data } = await apiClient.get<{ invitations: ApiReceivedInvitation[] }>(
      endpoints.invitations.mine,
    );
    return data.invitations.map((i) => ({
      id: i.id,
      wishlistTitle: i.workspace_name,
      invitedBy: i.invited_by ?? "Someone",
      role: i.role,
    }));
  },

  /** Joins the wishlist and returns its id. */
  async accept(invitationId: number): Promise<number> {
    const { data } = await apiClient.post<{ workspace_id: number }>(
      endpoints.invitations.accept(invitationId),
    );
    return data.workspace_id;
  },

  async decline(invitationId: number): Promise<void> {
    await apiClient.post(endpoints.invitations.decline(invitationId));
  },
};

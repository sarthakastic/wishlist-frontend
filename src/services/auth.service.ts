import { apiClient } from "@/lib/api/axios";
import { endpoints } from "@/lib/api/endpoints";
import { API_BASE_URL } from "@/lib/config";
import type { MeResponse, MessageResponse } from "@/types/api/auth";
import type { CurrentUser } from "@/types/domain/user";

function toCurrentUser({ user }: MeResponse): CurrentUser {
  return {
    id: user.id,
    name: user.name?.trim() || user.email.split("@")[0],
    email: user.email,
    avatarUrl: user.profile_picture,
    sessionExpiresAt: user.exp,
  };
}

export const authService = {
  /** Full-page navigation: Google OAuth must run on the backend's origin. */
  googleLoginUrl: () => `${API_BASE_URL}${endpoints.auth.googleLogin}`,

  async getCurrentUser(): Promise<CurrentUser> {
    const { data } = await apiClient.get<MeResponse>(endpoints.users.me);
    return toCurrentUser(data);
  },

  async logout(): Promise<void> {
    await apiClient.post<MessageResponse>(endpoints.auth.logout);
  },
};

export interface CurrentUser {
  id: number;
  name: string;
  email: string;
  avatarUrl: string | null;
  /** Unix seconds when the session token expires */
  sessionExpiresAt: number;
}

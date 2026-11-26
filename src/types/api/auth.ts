// Shapes returned by the FastAPI backend (see docs/api-integration.md)

export interface MeResponse {
  message: string;
  user: {
    sub: string;
    name: string | null;
    exp: number;
    id: number;
    email: string;
    profile_picture: string | null;
    created_at: string | null;
  };
}

export interface MessageResponse {
  message: string;
}

// Every backend path in one place. Only endpoints that exist in the backend.

export const endpoints = {
  auth: {
    googleLogin: "/auth/google/login",
    logout: "/auth/logout",
  },
  users: {
    me: "/users/me",
  },
  workspaces: {
    list: "/workspaces",
    detail: (id: number) => `/workspaces/${id}`,
    contributors: (id: number) => `/workspaces/${id}/contributors`,
    contributor: (id: number, userId: number) =>
      `/workspaces/${id}/contributors/${userId}`,
    items: (id: number) => `/workspaces/${id}/items`,
    item: (id: number, itemId: number) => `/workspaces/${id}/items/${itemId}`,
    itemReservation: (id: number, itemId: number) =>
      `/workspaces/${id}/items/${itemId}/reservation`,
    contributions: (id: number) => `/workspaces/${id}/contributions`,
  },
  receivingAccount: {
    me: "/receiving-account/me",
    refresh: "/receiving-account/me/refresh",
  },
  contributions: {
    create: "/contributions",
    mine: "/contributions/me",
    received: "/contributions/received",
    detail: (id: number) => `/contributions/${id}`,
  },
  linkPreview: "/link-preview",
} as const;

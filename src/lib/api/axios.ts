import axios from "axios";

import { API_BASE_URL } from "@/lib/config";
import { toApiError } from "@/lib/api/api-error";

/**
 * Shared Axios instance. Authentication is the backend's HttpOnly cookie, so
 * there is no token to attach: `withCredentials` sends it with every request.
 */
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 15_000,
  headers: { Accept: "application/json" },
});

type UnauthorizedHandler = () => void;
let onUnauthorized: UnauthorizedHandler | null = null;

/** Registered by the QueryProvider so a 401 anywhere ends the session once. */
export function setUnauthorizedHandler(handler: UnauthorizedHandler | null) {
  onUnauthorized = handler;
}

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const apiError = toApiError(error);
    if (apiError.isUnauthorized) onUnauthorized?.();
    return Promise.reject(apiError);
  },
);

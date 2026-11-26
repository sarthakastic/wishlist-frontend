import "@tanstack/react-query";

import type { ApiError } from "@/lib/api/api-error";

// The axios interceptor turns every request failure into an ApiError
declare module "@tanstack/react-query" {
  interface Register {
    defaultError: ApiError;
  }
}

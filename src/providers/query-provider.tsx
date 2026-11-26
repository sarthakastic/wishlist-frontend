"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { ApiError } from "@/lib/api/api-error";
import { setUnauthorizedHandler } from "@/lib/api/axios";
import { authService } from "@/services/auth.service";

function shouldRetry(failureCount: number, error: unknown) {
  // Client errors (401/403/404/422…) won't succeed on retry
  if (error instanceof ApiError && error.status >= 400 && error.status < 500)
    return false;
  return failureCount < 2;
}

export function QueryProvider({ children }: { children: ReactNode }) {
  const router = useRouter();

  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            gcTime: 5 * 60_000,
            retry: shouldRetry,
            refetchOnWindowFocus: true,
          },
          mutations: { retry: false },
        },
      }),
  );

  // A 401 from any request means the session is no longer valid: clear the
  // (possibly stale) cookie and cached data, then sign in again
  useEffect(() => {
    let handling = false;
    setUnauthorizedHandler(() => {
      if (handling || window.location.pathname.startsWith("/login")) return;
      handling = true;
      queryClient.clear();
      authService
        .logout()
        .catch(() => undefined)
        .finally(() => router.replace("/login?reason=expired"));
    });
    return () => setUnauthorizedHandler(null);
  }, [queryClient, router]);

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

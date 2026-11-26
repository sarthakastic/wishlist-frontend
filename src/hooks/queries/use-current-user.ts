import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/query-keys";
import { authService } from "@/services/auth.service";

export function useCurrentUser() {
  return useQuery({
    queryKey: queryKeys.currentUser,
    queryFn: authService.getCurrentUser,
    staleTime: 5 * 60_000,
  });
}

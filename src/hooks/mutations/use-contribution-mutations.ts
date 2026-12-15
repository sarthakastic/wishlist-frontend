import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { queryKeys } from "@/lib/query-keys";
import {
  contributionService,
  receivingAccountService,
  type ReceivingAccountInput,
  type StartContributionInput,
} from "@/services/contribution.service";

export function useSaveReceivingAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      input,
      replace,
    }: {
      input: ReceivingAccountInput;
      replace: boolean;
    }) => receivingAccountService.save(input, replace),
    onSuccess: (account) => {
      queryClient.setQueryData(queryKeys.receivingAccount, account);
      toast.success(
        account.canReceive
          ? "You're ready to receive contributions"
          : "Details submitted. Cashfree is verifying them",
      );
    },
  });
}

export function useRefreshReceivingAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: receivingAccountService.refresh,
    onSuccess: (account) => queryClient.setQueryData(queryKeys.receivingAccount, account),
    onError: (error) => toast.error(error.message),
  });
}

export function useRemoveReceivingAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: receivingAccountService.remove,
    onSuccess: () => {
      queryClient.setQueryData(queryKeys.receivingAccount, null);
      toast.success("Receiving account removed");
    },
    onError: (error) => toast.error(error.message),
  });
}

export function useStartContribution(wishlistId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: StartContributionInput) => contributionService.start(input),
    // The new order holds part of the remaining amount
    onSettled: () =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.wishlists.funding(wishlistId),
      }),
  });
}

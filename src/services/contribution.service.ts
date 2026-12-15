import { ApiError } from "@/lib/api/api-error";
import { apiClient } from "@/lib/api/axios";
import { endpoints } from "@/lib/api/endpoints";
import type {
  ApiCheckout,
  ApiContribution,
  ApiContributionCreateRequest,
  ApiContributionCreateResponse,
  ApiContributionListResponse,
  ApiReceivingAccount,
  ApiReceivingAccountMutationResponse,
  ApiReceivingAccountRequest,
  ApiWorkspaceContributions,
} from "@/types/api/contribution";
import type {
  Checkout,
  Contribution,
  ReceivingAccount,
  WishFunding,
  WishlistFunding,
} from "@/types/domain/contribution";

/**
 * Contributions are paid through Cashfree's checkout. The backend creates the
 * order and only ever hands the browser a short-lived payment_session_id.
 */

function toReceivingAccount(account: ApiReceivingAccount): ReceivingAccount {
  return {
    id: account.id,
    status: account.status,
    statusReason: account.status_reason,
    canReceive: account.can_receive,
    accountHolder: account.account_holder,
    instrumentType: account.instrument_type,
    bankAccountNumber: account.bank_account_number,
    bankIfsc: account.bank_ifsc,
    vpa: account.vpa,
    pan: account.pan,
  };
}

function toCheckout(checkout: ApiCheckout | null | undefined): Checkout | null {
  if (!checkout) return null;
  return {
    paymentSessionId: checkout.payment_session_id,
    orderId: checkout.order_id,
    mode: checkout.mode,
  };
}

function toContribution(c: ApiContribution): Contribution {
  return {
    id: c.id,
    wishId: c.item_id,
    wishlistId: c.workspace_id,
    wishTitle: c.item_name,
    amount: Number(c.amount),
    message: c.message,
    isAnonymous: c.is_anonymous,
    contributor: c.contributor
      ? {
          id: c.contributor.id,
          name: c.contributor.name,
          avatarUrl: c.contributor.profile_picture,
        }
      : null,
    status: c.status,
    paidAt: c.paid_at,
    createdAt: c.created_at,
    isMine: c.is_mine,
    failureReason: c.failure_reason ?? null,
    paymentMethod: c.payment_method ?? null,
    recipientAmount: c.recipient_amount != null ? Number(c.recipient_amount) : null,
    checkout: toCheckout(c.checkout),
  };
}

export interface ReceivingAccountInput {
  accountHolder: string;
  phone: string;
  pan: string;
  method: "bank" | "upi";
  bankAccountNumber?: string;
  bankIfsc?: string;
  vpa?: string;
}

export interface StartContributionInput {
  wishId: number;
  amount: number;
  phone: string;
  message?: string;
  isAnonymous: boolean;
}

function receivingBody(input: ReceivingAccountInput): ApiReceivingAccountRequest {
  const body: ApiReceivingAccountRequest = {
    account_holder: input.accountHolder,
    phone: input.phone,
    pan: input.pan,
  };
  if (input.method === "upi") body.vpa = input.vpa;
  else {
    body.bank_account_number = input.bankAccountNumber;
    body.bank_ifsc = input.bankIfsc;
  }
  return body;
}

export const receivingAccountService = {
  /** null when the user hasn't set one up yet */
  async get(): Promise<ReceivingAccount | null> {
    try {
      const { data } = await apiClient.get<ApiReceivingAccount>(
        endpoints.receivingAccount.me,
      );
      return toReceivingAccount(data);
    } catch (error) {
      if (error instanceof ApiError && error.isNotFound) return null;
      throw error;
    }
  },

  /** Creates it, or replaces the current one when `replace` is set */
  async save(input: ReceivingAccountInput, replace: boolean): Promise<ReceivingAccount> {
    const url = endpoints.receivingAccount.me;
    const body = receivingBody(input);
    const { data } = replace
      ? await apiClient.put<ApiReceivingAccountMutationResponse>(url, body)
      : await apiClient.post<ApiReceivingAccountMutationResponse>(url, body);
    return toReceivingAccount(data.account);
  },

  async refresh(): Promise<ReceivingAccount> {
    const { data } = await apiClient.post<ApiReceivingAccount>(
      endpoints.receivingAccount.refresh,
    );
    return toReceivingAccount(data);
  },

  async remove(): Promise<void> {
    await apiClient.delete(endpoints.receivingAccount.me);
  },
};

export const contributionService = {
  async start(
    input: StartContributionInput,
  ): Promise<{ contribution: Contribution; checkout: Checkout | null }> {
    const body: ApiContributionCreateRequest = {
      item_id: input.wishId,
      amount: input.amount,
      phone: input.phone,
      message: input.message || null,
      is_anonymous: input.isAnonymous,
    };
    const { data } = await apiClient.post<ApiContributionCreateResponse>(
      endpoints.contributions.create,
      body,
    );
    return {
      contribution: toContribution(data.contribution),
      checkout: toCheckout(data.checkout),
    };
  },

  /** The backend re-checks unpaid contributions with Cashfree on every call */
  async get(id: number): Promise<Contribution> {
    const { data } = await apiClient.get<ApiContribution>(
      endpoints.contributions.detail(id),
    );
    return toContribution(data);
  },

  async listMine(): Promise<Contribution[]> {
    const { data } = await apiClient.get<ApiContributionListResponse>(
      endpoints.contributions.mine,
    );
    return data.contributions.map(toContribution);
  },

  async listReceived(): Promise<Contribution[]> {
    const { data } = await apiClient.get<ApiContributionListResponse>(
      endpoints.contributions.received,
    );
    return data.contributions.map(toContribution);
  },

  async wishlistFunding(wishlistId: number): Promise<WishlistFunding> {
    const { data } = await apiClient.get<ApiWorkspaceContributions>(
      endpoints.workspaces.contributions(wishlistId),
    );
    const byWishId = new Map<number, WishFunding>();
    data.items.forEach((item) => {
      const target = Number(item.target);
      const raised = Number(item.raised);
      byWishId.set(item.item_id, {
        target,
        raised,
        remaining: Number(item.remaining),
        contributionCount: item.contribution_count,
        percent: target > 0 ? Math.min(100, Math.round((raised / target) * 100)) : 0,
      });
    });
    return {
      receivingEnabled: data.receiving_enabled,
      commissionPercent: Number(data.commission_percent),
      byWishId,
      contributions: data.contributions.map(toContribution),
    };
  },
};

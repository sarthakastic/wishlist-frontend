// Backend shapes for receiving accounts (wisher onboarding) and contributions.

export type ApiReceivingStatus = "pending" | "active" | "failed";

export interface ApiReceivingAccount {
  id: number;
  status: ApiReceivingStatus;
  provider_status: string | null;
  status_reason: string | null;
  can_receive: boolean;
  account_holder: string;
  instrument_type: "bank" | "upi";
  /** Always masked, e.g. XXXXXX1191 */
  bank_account_number: string | null;
  bank_ifsc: string | null;
  vpa: string | null;
  /** Always masked, e.g. XXXXXX234D */
  pan: string;
  created_at: string;
  updated_at: string;
}

export interface ApiReceivingAccountMutationResponse {
  message: string;
  account: ApiReceivingAccount;
}

export interface ApiReceivingAccountRequest {
  account_holder: string;
  phone: string;
  pan: string;
  bank_account_number?: string;
  bank_ifsc?: string;
  vpa?: string;
}

export type ApiContributionStatus = "CREATED" | "PAID" | "FAILED" | "EXPIRED";

export interface ApiContribution {
  id: number;
  item_id: number | null;
  workspace_id: number | null;
  item_name: string;
  amount: number;
  currency: string;
  message: string | null;
  is_anonymous: boolean;
  /** null when anonymous (unless it's your own) */
  contributor: { id: number; name: string | null; profile_picture: string | null } | null;
  status: ApiContributionStatus;
  paid_at: string | null;
  created_at: string;
  is_mine: boolean;
  /** Contributor and recipient only */
  failure_reason?: string | null;
  payment_method?: string | null;
  /** Recipient only */
  recipient_amount?: number;
  commission_amount?: number;
  /** GET /contributions/{id} for the contributor only */
  checkout?: ApiCheckout | null;
}

export interface ApiCheckout {
  payment_session_id: string;
  order_id: string;
  mode: "sandbox" | "production";
  expires_at: string;
}

export interface ApiContributionCreateRequest {
  item_id: number;
  amount: number;
  phone: string;
  message?: string | null;
  is_anonymous?: boolean;
}

export interface ApiContributionCreateResponse {
  message: string;
  contribution: ApiContribution;
  checkout: ApiCheckout | null;
}

export interface ApiContributionListResponse {
  count: number;
  contributions: ApiContribution[];
}

export interface ApiWorkspaceContributions {
  workspace_id: number;
  receiving_enabled: boolean;
  commission_percent: number;
  items: {
    item_id: number;
    target: number;
    raised: number;
    remaining: number;
    contribution_count: number;
  }[];
  contributions: ApiContribution[];
}

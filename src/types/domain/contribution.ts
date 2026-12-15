// Frontend model for money towards wishes. Payments run through Cashfree; the
// wisher's share is settled by Cashfree straight to their own bank account.

export type ReceivingStatus = "pending" | "active" | "failed";

export interface ReceivingAccount {
  id: number;
  status: ReceivingStatus;
  statusReason: string | null;
  canReceive: boolean;
  accountHolder: string;
  instrumentType: "bank" | "upi";
  /** Masked */
  bankAccountNumber: string | null;
  bankIfsc: string | null;
  /** Masked */
  vpa: string | null;
  /** Masked */
  pan: string;
}

export type ContributionStatus = "CREATED" | "PAID" | "FAILED" | "EXPIRED";

export interface Checkout {
  paymentSessionId: string;
  orderId: string;
  mode: "sandbox" | "production";
}

export interface Contribution {
  id: number;
  wishId: number | null;
  wishlistId: number | null;
  wishTitle: string;
  amount: number;
  message: string | null;
  isAnonymous: boolean;
  contributor: { id: number; name: string | null; avatarUrl: string | null } | null;
  status: ContributionStatus;
  paidAt: string | null;
  createdAt: string;
  isMine: boolean;
  failureReason: string | null;
  paymentMethod: string | null;
  /** Only visible to the wisher */
  recipientAmount: number | null;
  checkout: Checkout | null;
}

export interface WishFunding {
  target: number;
  raised: number;
  remaining: number;
  contributionCount: number;
  /** 0–100 */
  percent: number;
}

export interface WishlistFunding {
  receivingEnabled: boolean;
  commissionPercent: number;
  byWishId: Map<number, WishFunding>;
  contributions: Contribution[];
}

import { HandCoins } from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/common/empty-state";
import { UserAvatar } from "@/components/common/user-avatar";
import { Badge } from "@/components/ui/badge";
import { formatAmount, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Contribution, ContributionStatus } from "@/types/domain/contribution";

const STATUS: Record<ContributionStatus, { label: string; className: string }> = {
  PAID: { label: "Paid", className: "bg-success-bg text-success-fg" },
  CREATED: { label: "Awaiting payment", className: "bg-warning-bg text-warning-fg" },
  FAILED: { label: "Not completed", className: "bg-error-bg text-error-fg" },
  EXPIRED: { label: "Expired", className: "bg-muted text-muted-foreground" },
};

export function ContributionStatusBadge({ status }: { status: ContributionStatus }) {
  return (
    <Badge
      variant="outline"
      className={cn("border-transparent font-medium", STATUS[status].className)}
    >
      {STATUS[status].label}
    </Badge>
  );
}

/**
 * Contributions with who gave (unless anonymous), the wish, amount and message.
 * `showWish` adds the wish name; `asRecipient` shows the share the wisher gets.
 */
export function ContributionList({
  contributions,
  showWish = false,
  showStatus = false,
  asRecipient = false,
  emptyTitle,
  emptyDescription,
}: {
  contributions: Contribution[];
  showWish?: boolean;
  showStatus?: boolean;
  asRecipient?: boolean;
  emptyTitle: string;
  emptyDescription: string;
}) {
  if (contributions.length === 0) {
    return (
      <EmptyState icon={HandCoins} title={emptyTitle} description={emptyDescription} />
    );
  }

  return (
    <ul className="divide-y divide-border/70 overflow-hidden rounded-2xl bg-card shadow-soft ring-1 ring-border">
      {contributions.map((c) => {
        const name = c.contributor?.name ?? (c.isAnonymous ? "Anonymous" : "Someone");
        return (
          <li key={c.id} className="flex items-start gap-4 p-4 sm:p-5">
            <UserAvatar
              name={name}
              src={c.contributor?.avatarUrl ?? null}
              className="size-10"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <p className="text-sm text-plum">
                  <span className="font-medium">{c.isMine ? "You" : name}</span>
                  {showWish ? (
                    <>
                      {" "}
                      <span className="text-muted-foreground">for</span>{" "}
                      {c.wishlistId ? (
                        <Link
                          href={`/wishes/${c.wishlistId}`}
                          className="font-medium underline-offset-4 hover:underline"
                        >
                          {c.wishTitle}
                        </Link>
                      ) : (
                        <span className="font-medium">{c.wishTitle}</span>
                      )}
                    </>
                  ) : null}
                </p>
                <p className="font-medium text-burgundy tabular-nums">
                  {formatAmount(c.amount)}
                </p>
              </div>
              {c.message ? (
                <p className="text-sm leading-relaxed text-muted-foreground">
                  “{c.message}”
                </p>
              ) : null}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                <span>{formatDate(c.paidAt ?? c.createdAt)}</span>
                {asRecipient && c.recipientAmount !== null ? (
                  <span>You receive {formatAmount(c.recipientAmount)}</span>
                ) : null}
                {showStatus ? <ContributionStatusBadge status={c.status} /> : null}
                {showStatus && c.status === "CREATED" ? (
                  <Link
                    href={`/contributions/${c.id}`}
                    className="font-medium text-burgundy underline-offset-4 hover:underline"
                  >
                    Check status
                  </Link>
                ) : null}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

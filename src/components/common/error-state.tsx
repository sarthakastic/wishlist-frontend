"use client";

import { Lock, RefreshCw, SearchX, TriangleAlert } from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { ApiError } from "@/lib/api/api-error";

export function ErrorState({
  error,
  onRetry,
  className,
}: {
  error: unknown;
  onRetry?: () => void;
  className?: string;
}) {
  const apiError = error instanceof ApiError ? error : null;

  if (apiError?.isForbidden) {
    return (
      <EmptyState
        className={className}
        icon={Lock}
        title="This wishlist is private"
        description="Only its owner and collaborators can see it. Ask the owner to invite you."
        action={
          <Button asChild variant="outline">
            <Link href="/wishes">Back to my wishes</Link>
          </Button>
        }
      />
    );
  }

  if (apiError?.isNotFound) {
    return (
      <EmptyState
        className={className}
        icon={SearchX}
        title="We couldn't find that"
        description="It may have been deleted, or the link may be incorrect."
        action={
          <Button asChild variant="outline">
            <Link href="/wishes">Back to my wishes</Link>
          </Button>
        }
      />
    );
  }

  return (
    <EmptyState
      className={className}
      icon={TriangleAlert}
      title="Something went wrong"
      description={apiError?.message ?? "Please try again in a moment."}
      action={
        onRetry ? (
          <Button variant="outline" onClick={onRetry}>
            <RefreshCw data-icon="inline-start" />
            Try again
          </Button>
        ) : null
      }
    />
  );
}

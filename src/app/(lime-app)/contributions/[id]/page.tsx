import type { Metadata } from "next";
import { Suspense } from "react";

import { ContributionStatusView } from "@/components/contributions/contribution-status-view";
import { Skeleton } from "@/components/dashboard-lime/parts";
import { RailShell } from "@/components/dashboard-lime/rail-shell";

export const metadata: Metadata = { title: "Contribution" };

// Also Cashfree's return_url after checkout
export default function ContributionPage({ params }: PageProps<"/contributions/[id]">) {
  return (
    <RailShell>
      <Suspense fallback={<Skeleton className="mx-auto mt-10 h-80 max-w-xl" />}>
        {params.then(({ id }) => (
          <ContributionStatusView contributionId={Number(id)} />
        ))}
      </Suspense>
    </RailShell>
  );
}

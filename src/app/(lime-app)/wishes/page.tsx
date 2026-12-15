import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { CardGridSkeleton } from "@/components/common/loading-state";
import { PageHeader } from "@/components/common/page-header";
import { WishlistBrowser } from "@/components/wishlist/wishlist-browser";
import { Button } from "@/components/ui/button";
import { RailShell } from "@/components/dashboard-lime/rail-shell";

export const metadata: Metadata = { title: "My Wishes" };

export default function WishesPage() {
  return (
    <RailShell>
      <div className="mt-10">
        <div className="space-y-10">
          <PageHeader
            eyebrow="Wishlists"
            title="My Wishes"
            description="Every wishlist you've created, and the ones shared with you."
            actions={
              <Button asChild size="lg">
                <Link href="/wishes/new">
                  <Plus data-icon="inline-start" />
                  New wishlist
                </Link>
              </Button>
            }
          />
          {/* useSearchParams inside needs a Suspense boundary */}
          <Suspense fallback={<CardGridSkeleton />}>
            <WishlistBrowser />
          </Suspense>
        </div>
      </div>
    </RailShell>
  );
}

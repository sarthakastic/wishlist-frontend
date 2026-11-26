import type { Metadata } from "next";

import { PageHeader } from "@/components/common/page-header";
import { CreateWishlistFlow } from "@/components/occasion/create-wishlist-flow";

export const metadata: Metadata = { title: "Create a wishlist" };

export default function NewWishlistPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <PageHeader
        eyebrow="New wishlist"
        title="Create a wishlist"
        description="Four short steps to a wishlist your loved ones will enjoy fulfilling."
      />
      <CreateWishlistFlow />
    </div>
  );
}

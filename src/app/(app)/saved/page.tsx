import type { Metadata } from "next";

import { FeaturePreview } from "@/components/common/feature-preview";
import { images } from "@/lib/images";

export const metadata: Metadata = { title: "Saved Wishes" };

export default function SavedPage() {
  return (
    <FeaturePreview
      eyebrow="Saved Wishes"
      title="Ideas worth keeping"
      description="Save wishes you love from any wishlist, and browse curated ideas for every occasion."
      image={images.travel}
      imageAlt="An overwater villa above turquoise water"
      features={[
        "Save wishes from other people's wishlists",
        "Curated ideas for weddings, birthdays and more",
        "Add a saved idea to your own wishlist in one tap",
      ]}
    />
  );
}

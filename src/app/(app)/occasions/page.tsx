import type { Metadata } from "next";

import { FeaturePreview } from "@/components/common/feature-preview";
import { images } from "@/lib/images";

export const metadata: Metadata = { title: "Occasions" };

export default function OccasionsPage() {
  return (
    <FeaturePreview
      eyebrow="Occasions"
      title="Your celebrations, in one calendar"
      description="Plan around the dates that matter. Each occasion keeps its date, venue and cover photo alongside its wishlist."
      image={images.anniversary}
      imageAlt="A couple raising wine glasses at a formal dinner"
      features={[
        "Event date, location and description for every wishlist",
        "Upcoming occasions with countdowns",
        "Join a friend's occasion with an invitation code",
        "Custom cover photography",
      ]}
    />
  );
}

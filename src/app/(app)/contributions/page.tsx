import type { Metadata } from "next";

import { FeaturePreview } from "@/components/common/feature-preview";
import { images } from "@/lib/images";

export const metadata: Metadata = { title: "Contributions" };

export default function ContributionsPage() {
  return (
    <FeaturePreview
      eyebrow="Contributions"
      title="Every gift, beautifully accounted for"
      description="See what you've given and what you've received, from single gifts to group contributions towards bigger wishes."
      image={images.espresso}
      imageAlt="Espresso pouring from a steel machine into a porcelain cup"
      features={[
        "Contributions you've made, with amounts and messages",
        "Contributions received on each of your wishlists",
        "Pending and completed contributions, filterable",
        "Group gifting progress for expensive wishes",
      ]}
    />
  );
}

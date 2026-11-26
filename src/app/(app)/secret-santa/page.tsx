import type { Metadata } from "next";

import { FeaturePreview } from "@/components/common/feature-preview";
import { images } from "@/lib/images";

export const metadata: Metadata = { title: "Secret Santa" };

export default function SecretSantaPage() {
  return (
    <FeaturePreview
      eyebrow="Secret Santa"
      title="A gift exchange, thoughtfully arranged"
      description="Gather your circle, set a budget and let Wisho draw names. Everyone shares a wishlist, so every gift is one they'll love."
      image={images.secretSanta}
      imageAlt="Gift boxes topped with red baubles"
      features={[
        "Create a group and invite participants with a link",
        "Set a spending budget for everyone",
        "Random assignment that stays private to each giver",
        "See only your match's wishlist, and mark your gift as given",
      ]}
    />
  );
}

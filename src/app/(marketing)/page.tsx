import type { Metadata, Viewport } from "next";

import { Hero } from "@/components/landing/hero";
import { LandingNav } from "@/components/landing/landing-nav";
import {
  Faq,
  Features,
  FinalCta,
  HowItWorks,
  LandingFooter,
  OccasionsMarquee,
  Statement,
} from "@/components/landing/sections";

export const metadata: Metadata = {
  title: { absolute: "Wisho · Gifts they’ll actually wish for" },
  description:
    "Create a wishlist for any occasion, share one link, and let friends gift a wish on their own or chip in together. Money goes straight to the wisher's bank, with no platform fee.",
};

export const viewport: Viewport = { themeColor: "#090b0b" };

export default function LandingPage() {
  return (
    <>
      <LandingNav />
      <main>
        <Hero />
        <OccasionsMarquee />
        <HowItWorks />
        <Features />
        <Statement />
        <Faq />
        <FinalCta />
      </main>
      <LandingFooter />
    </>
  );
}

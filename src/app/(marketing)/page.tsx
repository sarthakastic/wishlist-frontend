import type { Metadata, Viewport } from "next";

import { Hero } from "@/components/landing/hero";
import { LandingNav } from "@/components/landing/landing-nav";
import {
  Faq,
  Features,
  FinalCta,
  HowItWorks,
  LandingFooter,
  Eyebrow,
  Mark,
  OccasionsMarquee,
  SectionTitle,
  Statement,
} from "@/components/landing/sections";
import { Reveal } from "@/components/landing/reveal";
import { StorySection } from "@/components/landing/story-section";

export const metadata: Metadata = {
  title: { absolute: "Wisho · The best gifts aren’t guessed. They’re wished for." },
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
        <StorySection
          className="scroll-mt-24 pb-28 lg:pb-36"
          header={
            <Reveal>
              <Eyebrow>A gift story</Eyebrow>
              <SectionTitle>
                How one link became <Mark>the perfect gift.</Mark>
              </SectionTitle>
            </Reveal>
          }
        />
        <Features />
        <Statement />
        <Faq />
        <FinalCta />
      </main>
      <LandingFooter />
    </>
  );
}

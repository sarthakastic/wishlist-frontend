import type { Metadata, Viewport } from "next";

import { StoryLanding } from "@/components/landing/versions/story";

// Landing design candidate 5 (Story); not indexed while a design is being chosen
export const metadata: Metadata = {
  title: { absolute: "Wisho · Design 5: Story" },
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#090b0b" };

export default function Page() {
  return <StoryLanding />;
}

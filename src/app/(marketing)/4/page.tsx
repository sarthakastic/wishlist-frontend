import type { Metadata, Viewport } from "next";

import { PosterLanding } from "@/components/landing/versions/poster";

// Landing design candidate 4 (Poster); not indexed while a design is being chosen
export const metadata: Metadata = {
  title: { absolute: "Wisho · Design 4: Poster" },
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#090b0b" };

export default function Page() {
  return <PosterLanding />;
}

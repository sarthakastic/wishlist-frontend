import type { Metadata, Viewport } from "next";

import { MinimalLanding } from "@/components/landing/versions/minimal";

// Landing design candidate 6 (Minimal); not indexed while a design is being chosen
export const metadata: Metadata = {
  title: { absolute: "Wisho · Design 6: Minimal" },
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#090b0b" };

export default function Page() {
  return <MinimalLanding />;
}

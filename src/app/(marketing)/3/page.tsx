import type { Metadata, Viewport } from "next";

import { TryItLanding } from "@/components/landing/versions/try-it";

// Landing design candidate 3 (Try it); not indexed while a design is being chosen
export const metadata: Metadata = {
  title: { absolute: "Wisho · Design 3: Try it" },
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#090b0b" };

export default function Page() {
  return <TryItLanding />;
}

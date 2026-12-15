import type { Metadata, Viewport } from "next";

import { EditorialLanding } from "@/components/landing/versions/editorial";

// Landing design candidate 2 (Editorial); not indexed while a design is being chosen
export const metadata: Metadata = {
  title: { absolute: "Wisho · Design 2: Editorial" },
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#090b0b" };

export default function Page() {
  return <EditorialLanding />;
}

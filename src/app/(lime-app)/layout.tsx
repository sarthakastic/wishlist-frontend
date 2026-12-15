import type { ReactNode } from "react";

import { landingFontVariables } from "@/app/landing-fonts";
import { LandingShell } from "@/components/landing/landing-shell";

// Signed-in pages in the acid-lime theme. Each page draws its own navigation.
export default function LimeAppLayout({ children }: { children: ReactNode }) {
  return (
    <LandingShell className={`lime-app ${landingFontVariables}`}>{children}</LandingShell>
  );
}

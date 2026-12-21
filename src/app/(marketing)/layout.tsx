import type { ReactNode } from "react";

import { landingFontVariables } from "@/app/landing-fonts";
import { LandingShell } from "@/components/landing/landing-shell";

// Public marketing pages: own fonts and the dark/light landing theme
export default function MarketingLayout({ children }: { children: ReactNode }) {
  return <LandingShell className={landingFontVariables}>{children}</LandingShell>;
}

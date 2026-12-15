import type { ReactNode } from "react";

import { landingFontVariables } from "@/app/landing-fonts";
import { LandingShell } from "@/components/landing/landing-shell";
import { VersionSwitcher } from "@/components/landing/version-switcher";

// Public marketing pages: own fonts and the dark/light landing theme
export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <LandingShell className={landingFontVariables}>
      {children}
      {/* Temporary, while choosing a landing design */}
      <VersionSwitcher />
    </LandingShell>
  );
}

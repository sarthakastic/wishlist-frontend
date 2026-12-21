import type { ReactNode } from "react";

import { landingFontVariables } from "@/app/landing-fonts";
import { LandingShell } from "@/components/landing/landing-shell";
import { LandingFooter } from "@/components/landing/sections";

// Sign-in pages share the acid-lime design and theme toggle with the landing page
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <LandingShell className={landingFontVariables}>
      {children}
      <LandingFooter />
    </LandingShell>
  );
}

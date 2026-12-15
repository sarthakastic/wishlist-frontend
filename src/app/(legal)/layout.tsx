import type { Viewport } from "next";
import type { ReactNode } from "react";

import { landingFontVariables } from "@/app/landing-fonts";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingShell } from "@/components/landing/landing-shell";
import { LandingFooter } from "@/components/landing/sections";

const LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#faq", label: "FAQ" },
];

export const viewport: Viewport = { themeColor: "#090b0b" };

// Contact and policy pages: public, with the landing page's nav, footer and theme
export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <LandingShell className={landingFontVariables}>
      <LandingNav links={LINKS} />
      {children}
      <LandingFooter />
    </LandingShell>
  );
}

import type { Metadata } from "next";

import { ContributionsView } from "@/components/contributions/contributions-view";
import { RailShell } from "@/components/dashboard-lime/rail-shell";

export const metadata: Metadata = { title: "Contributions" };

export default function ContributionsPage() {
  return (
    <RailShell>
      <ContributionsView />
    </RailShell>
  );
}

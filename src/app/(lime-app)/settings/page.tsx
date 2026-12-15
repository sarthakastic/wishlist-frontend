import type { Metadata } from "next";

import { RailShell } from "@/components/dashboard-lime/rail-shell";
import { SettingsView } from "@/components/settings/settings-view";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <RailShell>
      <SettingsView />
    </RailShell>
  );
}

import type { Metadata } from "next";

import { RailDashboard } from "@/components/dashboard-lime/rail";

// Signed-in only (see proxy.ts)
export const metadata: Metadata = { title: "Home" };

export default function DashboardPage() {
  return <RailDashboard />;
}

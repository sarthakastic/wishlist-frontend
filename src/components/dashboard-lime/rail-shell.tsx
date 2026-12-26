"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";

import {
  DASH_NAV,
  isCurrentPage,
  LimeAvatar,
  MobileNavRow,
  SignOutButton,
  TodayLabel,
} from "@/components/dashboard-lime/parts";
import { ThemeToggle } from "@/components/landing/landing-shell";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { cn } from "@/lib/utils";

/** Signed-in lime pages: the lime icon rail (a pill row on phones) and a header */
export function RailShell({ children }: { children: ReactNode }) {
  const { data: user } = useCurrentUser();

  return (
    <div className="flex min-h-svh">
      <aside className="sticky top-0 hidden h-svh w-20 shrink-0 flex-col items-center justify-between bg-land-lime py-6 text-land-on-lime md:flex">
        <Link
          href="/dashboard"
          aria-label="Dashboard"
          className="grid size-12 place-items-center text-2xl font-semibold tracking-[-0.06em]"
        >
          w.
        </Link>
        {/* Reading the URL needs a Suspense boundary on dynamic routes */}
        <Suspense fallback={<RailLinks pathname={null} />}>
          <ActiveRailLinks />
        </Suspense>
        <SignOutButton compact className="text-land-on-lime/70 hover:text-land-on-lime" />
      </aside>

      <div className="min-w-0 flex-1 px-4 py-6 pb-12 sm:px-8 lg:px-12">
        {/* Phone: the rail becomes a lime bar */}
        <Suspense fallback={<MobileNavRow pathname={null} className="mb-6" />}>
          <ActiveMobileNav />
        </Suspense>

        <header className="flex items-center justify-between gap-4">
          <TodayLabel className="text-sm text-land-muted" />
          <div className="flex items-center gap-3">
            <ThemeToggle />
            {user ? <LimeAvatar name={user.name} src={user.avatarUrl} /> : null}
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}

function ActiveRailLinks() {
  return <RailLinks pathname={usePathname()} />;
}

function ActiveMobileNav() {
  return <MobileNavRow pathname={usePathname()} className="mb-6" />;
}

function RailLinks({ pathname }: { pathname: string | null }) {
  return (
    <nav aria-label="Main" className="flex flex-col gap-3">
      {DASH_NAV.map((item) => {
        const active = isCurrentPage(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            title={item.label}
            aria-current={active ? "page" : undefined}
            className={cn(
              "grid size-12 place-items-center rounded-2xl transition-colors",
              active ? "bg-land-on-lime text-land-lime" : "hover:bg-land-on-lime/10",
            )}
          >
            <item.icon className="size-5" />
            <span className="sr-only">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

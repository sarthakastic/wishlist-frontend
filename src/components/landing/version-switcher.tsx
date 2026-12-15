"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

type Version = { href: string; label: string; name: string };

// Design candidates while one is being chosen. Remove once decided.
export const LANDING_VERSIONS: Version[] = [
  { href: "/", label: "1", name: "Original" },
  { href: "/2", label: "2", name: "Editorial" },
  { href: "/3", label: "3", name: "Try it" },
  { href: "/4", label: "4", name: "Poster" },
  { href: "/5", label: "5", name: "Story" },
  { href: "/6", label: "6", name: "Minimal" },
];

export const LANDING_SIGN_IN_VERSIONS: Version[] = [
  { href: "/login", label: "1", name: "Lime poster" },
  { href: "/login/2", label: "2", name: "Floating chips" },
  { href: "/login/3", label: "3", name: "Live preview" },
  { href: "/login/4", label: "4", name: "Gift pass" },
];

export function VersionSwitcher({
  versions = LANDING_VERSIONS,
  label = "Design",
}: {
  versions?: Version[];
  label?: string;
}) {
  const pathname = usePathname();

  return (
    <nav
      aria-label={`${label} designs`}
      className="fixed bottom-5 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-1 rounded-full border border-land-border bg-land-surface/90 p-1.5 pl-4 text-xs shadow-[0_20px_50px_-20px_rgb(0_0_0/0.7)] backdrop-blur-xl"
    >
      <span className="mr-2 hidden text-land-muted sm:inline">{label}</span>
      {versions.map((version) => {
        const active = pathname === version.href;
        return (
          <Link
            key={version.href}
            href={version.href}
            title={version.name}
            aria-current={active ? "page" : undefined}
            className={cn(
              "grid h-8 min-w-8 place-items-center rounded-full px-2.5 font-medium transition-colors",
              active
                ? "bg-land-lime text-land-on-lime"
                : "text-land-text hover:bg-land-elevated",
            )}
          >
            <span>
              {version.label}
              <span className="hidden md:inline"> · {version.name}</span>
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

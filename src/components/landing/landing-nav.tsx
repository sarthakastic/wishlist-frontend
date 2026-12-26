"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { ThemeToggle } from "@/components/landing/landing-shell";
import { cn } from "@/lib/utils";

export type NavLink = { href: string; label: string };

const LINKS: NavLink[] = [
  { href: "#how", label: "How it works" },
  { href: "#story", label: "Story" },
  { href: "#features", label: "Features" },
  { href: "#occasions", label: "Occasions" },
  { href: "#faq", label: "FAQ" },
];

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Wisho home"
      className={cn("inline-flex items-baseline gap-1 text-land-text", className)}
    >
      <span className="text-2xl font-semibold tracking-[-0.04em]">wisho</span>
      <span aria-hidden className="size-2 rounded-full bg-land-lime" />
    </Link>
  );
}

export function LandingNav({ links = LINKS }: { links?: NavLink[] }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      {/* Reading progress */}
      <div
        aria-hidden
        className="l-progress absolute inset-x-0 top-0 h-[2px] bg-land-lime"
      />
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full px-4 whitespace-nowrap transition-all duration-500 ease-out sm:px-5",
          scrolled
            ? "border border-land-border bg-land-bg/70 shadow-[0_20px_50px_-30px_rgb(0_0_0/0.6)] backdrop-blur-xl"
            : "border border-transparent",
        )}
      >
        <Wordmark />
        <ul className="hidden items-center gap-5 text-sm text-land-muted min-[840px]:flex lg:gap-7">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="l-underline pb-0.5 transition-colors hover:text-land-text"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/login"
            className="hidden px-3 py-3 text-sm text-land-muted transition-colors hover:text-land-text sm:inline"
          >
            Sign in
          </Link>
          <Link
            href="/login"
            className="l-btn-shine inline-flex h-10 items-center gap-1.5 rounded-full bg-land-lime px-4 text-sm font-medium text-land-on-lime transition-colors hover:bg-land-lime-hover max-[319px]:px-3"
          >
            Start free
            <ArrowUpRight className="size-4 max-[319px]:hidden" />
          </Link>
        </div>
      </nav>
    </header>
  );
}

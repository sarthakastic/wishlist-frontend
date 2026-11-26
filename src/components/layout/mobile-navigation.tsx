"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { BrandLogo } from "@/components/common/brand-logo";
import { isActive, MOBILE_PRIMARY, NAV_ITEMS } from "@/components/layout/navigation";
import { WithPathname } from "@/components/layout/with-pathname";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function MobileDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu" className="lg:hidden">
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-[290px] border-sidebar-border bg-sidebar p-0"
      >
        <SheetHeader className="px-6 pt-6">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <BrandLogo />
        </SheetHeader>
        <nav aria-label="Main" className="space-y-1 px-3 py-4">
          <WithPathname>
            {(pathname) =>
              NAV_ITEMS.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex h-12 items-center gap-3 rounded-xl px-3 text-[0.95rem] text-sidebar-foreground",
                      active &&
                        "bg-white font-medium text-burgundy shadow-soft ring-1 ring-sidebar-border",
                    )}
                  >
                    <item.icon className="size-5" strokeWidth={1.6} />
                    <span className="flex-1">{item.label}</span>
                    {item.comingSoon ? (
                      <span className="text-[0.65rem] tracking-wide text-warning-fg uppercase">
                        Soon
                      </span>
                    ) : null}
                  </Link>
                );
              })
            }
          </WithPathname>
        </nav>
      </SheetContent>
    </Sheet>
  );
}

export function MobileBottomNav() {
  const items = NAV_ITEMS.filter((item) => MOBILE_PRIMARY.includes(item.href));

  return (
    <nav
      aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <ul className="grid grid-cols-4">
        <WithPathname>
          {(pathname) =>
            items.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex h-16 flex-col items-center justify-center gap-1 text-[0.7rem] text-muted-foreground",
                      active && "font-medium text-burgundy",
                    )}
                  >
                    <item.icon className="size-5" strokeWidth={active ? 2 : 1.6} />
                    {item.label}
                  </Link>
                </li>
              );
            })
          }
        </WithPathname>
      </ul>
    </nav>
  );
}

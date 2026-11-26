"use client";

import { LogOut, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import Link from "next/link";

import { BrandLogo } from "@/components/common/brand-logo";
import { UserAvatar } from "@/components/common/user-avatar";
import { isActive, NAV_ITEMS } from "@/components/layout/navigation";
import { WithPathname } from "@/components/layout/with-pathname";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useLogout } from "@/hooks/mutations/use-logout";
import { useCurrentUser } from "@/hooks/queries/use-current-user";
import { cn } from "@/lib/utils";

export function AppSidebar({
  collapsed,
  onToggle,
}: {
  collapsed: boolean;
  onToggle: () => void;
}) {
  const { data: user } = useCurrentUser();
  const logout = useLogout();

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-svh shrink-0 flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-300 ease-out lg:flex",
        collapsed ? "w-[84px]" : "w-[264px]",
      )}
    >
      <div
        className={cn(
          "flex h-20 items-center",
          collapsed ? "justify-center" : "justify-between px-6",
        )}
      >
        {collapsed ? null : <BrandLogo />}
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          className="text-muted-foreground hover:bg-sidebar-accent"
        >
          {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
        </Button>
      </div>

      <nav aria-label="Main" className="flex-1 space-y-1 px-3 py-2">
        <WithPathname>
          {(pathname) =>
            NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item.href);
              const link = (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group flex h-11 items-center gap-3 rounded-xl px-3 text-sm text-sidebar-foreground transition-colors",
                    "hover:bg-sidebar-accent hover:text-burgundy",
                    active &&
                      "bg-white font-medium text-burgundy shadow-soft ring-1 ring-sidebar-border",
                    collapsed && "justify-center px-0",
                  )}
                >
                  <item.icon
                    className={cn(
                      "size-[1.15rem] shrink-0",
                      active ? "text-burgundy" : "opacity-75",
                    )}
                    strokeWidth={1.6}
                  />
                  {collapsed ? null : (
                    <>
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.comingSoon ? (
                        <span
                          className="size-1.5 rounded-full bg-gold/70"
                          aria-label="coming soon"
                        />
                      ) : null}
                    </>
                  )}
                </Link>
              );
              return collapsed ? (
                <Tooltip key={item.href}>
                  <TooltipTrigger asChild>{link}</TooltipTrigger>
                  <TooltipContent side="right">{item.label}</TooltipContent>
                </Tooltip>
              ) : (
                link
              );
            })
          }
        </WithPathname>
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <div
          className={cn(
            "flex items-center gap-3 rounded-xl p-2",
            collapsed && "flex-col",
          )}
        >
          {user ? <UserAvatar name={user.name} src={user.avatarUrl} /> : null}
          {collapsed || !user ? null : (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-plum">{user.name}</p>
              <p className="truncate text-xs text-muted-foreground">{user.email}</p>
            </div>
          )}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Sign out"
                disabled={logout.isPending}
                onClick={() => logout.mutate()}
                className="text-muted-foreground hover:bg-sidebar-accent hover:text-burgundy"
              >
                <LogOut />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Sign out</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </aside>
  );
}

"use client";

import { BrandLogo } from "@/components/common/brand-logo";
import { HeaderSearch } from "@/components/layout/header-search";
import { MobileDrawer } from "@/components/layout/mobile-navigation";
import { pageTitle } from "@/components/layout/navigation";
import { NotificationsButton } from "@/components/layout/notifications-button";
import { UserMenu } from "@/components/layout/user-menu";
import { WithPathname } from "@/components/layout/with-pathname";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-ivory/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:h-20 lg:px-10">
        <MobileDrawer />
        <BrandLogo className="lg:hidden" />
        <p className="hidden font-heading text-xl text-plum lg:block">
          <WithPathname>{(pathname) => pageTitle(pathname)}</WithPathname>
        </p>
        <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
          <HeaderSearch className="hidden w-64 md:block" />
          <NotificationsButton />
          <UserMenu />
        </div>
      </div>
    </header>
  );
}

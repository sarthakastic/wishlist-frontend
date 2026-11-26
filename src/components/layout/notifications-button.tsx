"use client";

import { Bell } from "lucide-react";

import { ComingSoonBadge } from "@/components/common/coming-soon";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function NotificationsButton() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Notifications"
          className="text-plum/80"
        >
          <Bell strokeWidth={1.6} />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-72">
        <div className="flex items-center justify-between">
          <p className="font-heading text-lg text-plum">Notifications</p>
          <ComingSoonBadge />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          You&apos;ll hear here when someone fulfils a wish or joins your wishlist.
        </p>
      </PopoverContent>
    </Popover>
  );
}

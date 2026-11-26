"use client";

import { LogOut, Mail, ShieldCheck } from "lucide-react";

import { ComingSoonNote } from "@/components/common/coming-soon";
import { ErrorState } from "@/components/common/error-state";
import { UserAvatar } from "@/components/common/user-avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useLogout } from "@/hooks/mutations/use-logout";
import { useCurrentUser } from "@/hooks/queries/use-current-user";

export function SettingsView() {
  const { data: user, isPending, error, refetch } = useCurrentUser();
  const logout = useLogout();

  if (isPending) return <Skeleton className="h-56 w-full rounded-2xl bg-blush/70" />;
  if (error) return <ErrorState error={error} onRetry={() => void refetch()} />;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <section className="space-y-6 rounded-2xl bg-card p-6 shadow-soft ring-1 ring-border sm:p-8">
        <h2 className="text-xl font-medium">Profile</h2>
        <div className="flex items-center gap-5">
          <UserAvatar name={user.name} src={user.avatarUrl} className="size-16 text-lg" />
          <div className="min-w-0">
            <p className="truncate font-heading text-2xl text-plum">{user.name}</p>
            <p className="flex items-center gap-1.5 truncate text-sm text-muted-foreground">
              <Mail className="size-3.5" />
              {user.email}
            </p>
          </div>
        </div>
        <ComingSoonNote>
          Your name and photo come from your Google account. Editing them in Wisho is
          coming soon.
        </ComingSoonNote>
      </section>

      <section className="h-fit space-y-4 rounded-2xl bg-card p-6 shadow-soft ring-1 ring-border">
        <h2 className="text-xl font-medium">Security</h2>
        <p className="flex gap-2 text-sm text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success-fg" />
          Signed in with Google. Your session is stored in a secure, HttpOnly cookie.
        </p>
        <Button
          variant="outline"
          className="w-full"
          disabled={logout.isPending}
          onClick={() => logout.mutate()}
        >
          <LogOut data-icon="inline-start" />
          Sign out
        </Button>
      </section>
    </div>
  );
}

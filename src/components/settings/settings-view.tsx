"use client";

import { LogOut, Mail, ShieldCheck } from "lucide-react";
import type { CSSProperties } from "react";

import { ErrorNote, LimeAvatar, Skeleton } from "@/components/dashboard-lime/parts";
import { ThemeToggle } from "@/components/landing/landing-shell";
import { Mark } from "@/components/landing/sections";
import { LimeButton } from "@/components/settings/lime-ui";
import { ReceivingAccountPanel } from "@/components/settings/receiving-account-panel";
import { useLogout } from "@/hooks/mutations/use-logout";
import { useCurrentUser } from "@/hooks/queries/use-current-user";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function SettingsView() {
  const { data: user, isPending, error, refetch } = useCurrentUser();
  const logout = useLogout();

  return (
    <>
      <div className="mt-10">
        <p className="text-xs tracking-[0.2em] text-land-muted uppercase">Account</p>
        <h1
          className="l-fade-in mt-3 font-land-sans text-[clamp(2.4rem,5vw,4.2rem)] leading-[1] font-medium tracking-[-0.05em] text-land-text"
          style={delay(0)}
        >
          <Mark play delay={400}>
            Settings.
          </Mark>
        </h1>
      </div>

      {error ? (
        <div className="mt-10">
          <ErrorNote onRetry={() => void refetch()} />
        </div>
      ) : (
        <div className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="min-w-0 space-y-6">
            {/* Profile */}
            <section
              aria-labelledby="settings-profile"
              className="l-fade-in l-card rounded-3xl p-6 sm:p-8"
              style={delay(100)}
            >
              <h2
                id="settings-profile"
                className="font-land-sans text-xl font-medium tracking-tight text-land-text"
              >
                Profile
              </h2>
              {isPending ? (
                <Skeleton className="mt-6 h-20" />
              ) : (
                <div className="mt-6 flex items-center gap-5">
                  <LimeAvatar
                    name={user.name}
                    src={user.avatarUrl}
                    className="size-16 text-lg"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-land-serif text-3xl italic">
                      {user.name}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-land-muted">
                      <Mail className="size-3.5 shrink-0" />
                      <span className="truncate">{user.email}</span>
                    </p>
                  </div>
                </div>
              )}
              <p className="mt-6 rounded-2xl bg-land-elevated px-4 py-3 text-sm text-land-muted">
                Your name and photo come from your Google account. Editing them in Wisho
                is coming soon.
              </p>
            </section>

            <ReceivingAccountPanel />
          </div>

          <div className="min-w-0 space-y-6">
            {/* Appearance */}
            <section
              aria-labelledby="settings-appearance"
              className="l-fade-in l-card flex items-center justify-between gap-4 rounded-3xl p-6"
              style={delay(160)}
            >
              <div>
                <h2
                  id="settings-appearance"
                  className="font-land-sans text-xl font-medium tracking-tight text-land-text"
                >
                  Appearance
                </h2>
                <p className="mt-1 text-sm text-land-muted">Dark or light theme.</p>
              </div>
              <ThemeToggle />
            </section>

            {/* Security */}
            <section
              aria-labelledby="settings-security"
              className="l-fade-in l-card space-y-5 rounded-3xl p-6"
              style={delay(220)}
            >
              <h2
                id="settings-security"
                className="font-land-sans text-xl font-medium tracking-tight text-land-text"
              >
                Security
              </h2>
              <p className="flex gap-3 text-sm text-land-muted">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-land-lime text-land-on-lime">
                  <ShieldCheck className="size-4" />
                </span>
                Signed in with Google. Your session is stored in a secure, HttpOnly
                cookie.
              </p>
              <LimeButton
                variant="outline"
                className="w-full"
                disabled={logout.isPending}
                onClick={() => logout.mutate()}
              >
                <LogOut className="size-4" />
                Sign out
              </LimeButton>
            </section>
          </div>
        </div>
      )}
    </>
  );
}

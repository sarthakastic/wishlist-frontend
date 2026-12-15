import type { CSSProperties, ReactNode } from "react";

import {
  AuthTopBar,
  LimeGoogleButton,
  SignInFinePrint,
} from "@/components/auth/sign-in-parts";

// Sign-in design 4: the form sits on a lime "admit one" gift pass with a tear-off stub

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function PassSignIn({ notice }: { notice: ReactNode }) {
  return (
    <div className="relative isolate flex min-h-svh flex-col overflow-hidden px-6 py-6 sm:px-10 sm:py-8">
      <div aria-hidden className="l-grid absolute inset-0 -z-10" />
      <AuthTopBar />

      <div className="flex flex-1 flex-col items-center justify-center gap-8 py-16">
        <div className="l-fade-in w-full max-w-3xl" style={delay(100)}>
          <div className="flex -rotate-2 overflow-visible rounded-[2rem] bg-land-lime text-land-on-lime shadow-[0_40px_80px_-40px_rgb(0_0_0/0.7)] transition-transform duration-700 ease-out hover:rotate-0">
            {/* Main part */}
            <div className="flex-1 p-8 sm:p-10">
              <div className="flex items-center justify-between text-[0.7rem] font-semibold tracking-[0.25em] uppercase">
                <span>Wisho · Admit one</span>
                <span className="hidden sm:inline">Every occasion</span>
              </div>
              <h1 className="mt-8 font-land-sans text-[clamp(3rem,8vw,5.5rem)] leading-[0.9] font-semibold tracking-[-0.06em] text-land-on-lime">
                Come on <span className="font-land-serif font-normal italic">in.</span>
              </h1>
              <p className="mt-4 max-w-sm leading-relaxed text-land-on-lime/70">
                Your pass to wishlists friends can gift in full or chip in on, paid
                straight to your bank.
              </p>
              <div className="mt-8 max-w-sm space-y-4">
                {notice}
                <LimeGoogleButton ink />
              </div>
            </div>

            {/* Stub */}
            <div className="l-ticket-tear hidden w-44 flex-col justify-between p-6 sm:flex">
              <div>
                <p className="text-[0.65rem] font-semibold tracking-[0.25em] uppercase opacity-60">
                  No.
                </p>
                <p className="font-land-serif text-5xl italic">0001</p>
              </div>
              <div className="space-y-3">
                <p className="text-xs leading-snug font-medium">
                  Valid for weddings, birthdays &amp; everything between
                </p>
                <div
                  aria-hidden
                  className="h-12 w-full"
                  style={{
                    background:
                      "repeating-linear-gradient(90deg, var(--l-on-lime) 0 2px, transparent 2px 4px, var(--l-on-lime) 4px 5px, transparent 5px 8px)",
                  }}
                />
                <p className="text-[0.6rem] tracking-[0.2em] uppercase opacity-60">
                  Free entry
                </p>
              </div>
            </div>
          </div>
        </div>

        <SignInFinePrint className="l-fade-in" />
      </div>
    </div>
  );
}

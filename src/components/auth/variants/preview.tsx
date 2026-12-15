import type { CSSProperties, ReactNode } from "react";

import {
  AuthTopBar,
  LimeGoogleButton,
  SignInFinePrint,
} from "@/components/auth/sign-in-parts";
import { Mark } from "@/components/landing/sections";

// Sign-in design 3: a wishlist filling up on the left (what friends will see), form on the right

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const WISHES = [
  { name: "Espresso machine", price: "₹48,000", pct: "72%" },
  { name: "Weekend in Goa", price: "₹42,000", pct: "38%" },
  { name: "Cookware set", price: "₹18,500", pct: "100%" },
];

const GIFTS = [
  { initial: "K", name: "Kabir", amount: "₹2,500", note: "Congrats, you two!" },
  {
    initial: "D",
    name: "Dev",
    amount: "₹18,500",
    note: "The whole cookware set, on me!",
  },
  { initial: "?", name: "Anonymous", amount: "₹1,000", note: "" },
];

export function PreviewSignIn({ notice }: { notice: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col px-6 py-6 sm:px-10 sm:py-8">
      <AuthTopBar />

      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-14 py-14 lg:grid-cols-2">
        {/* What your friends see */}
        <div className="relative isolate order-2 lg:order-1">
          <div aria-hidden className="l-grid absolute -inset-10 -z-10" />
          <div
            className="l-fade-in l-card mx-auto max-w-md rounded-[2rem] p-6 sm:p-7"
            style={delay(200)}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs tracking-[0.18em] text-land-muted uppercase">
                  Wedding wishlist
                </p>
                <p className="mt-1 text-xl font-medium tracking-tight">
                  Riya &amp; Arjun
                </p>
              </div>
              <span className="rounded-full bg-land-lime px-3 py-1 text-xs font-medium text-land-on-lime">
                Live
              </span>
            </div>

            <ul className="mt-6 space-y-4">
              {WISHES.map((wish, index) => (
                <li key={wish.name}>
                  <div className="flex justify-between text-sm">
                    <span>{wish.name}</span>
                    <span className="text-land-muted">{wish.price}</span>
                  </div>
                  <div
                    className="l-bar-auto mt-2 h-2 overflow-hidden rounded-full bg-land-border"
                    style={
                      {
                        "--w": wish.pct,
                        animationDelay: `${index * 150}ms`,
                      } as CSSProperties
                    }
                  >
                    <span
                      className="block h-full rounded-full bg-land-lime"
                      style={{ animationDelay: `${800 + index * 200}ms` }}
                    />
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-7 text-xs tracking-[0.18em] text-land-muted uppercase">
              Just now
            </p>
            <ul className="mt-3 space-y-2">
              {GIFTS.map((gift, index) => (
                <li
                  key={gift.name}
                  className="l-fade-in flex items-center gap-3 rounded-2xl bg-land-elevated px-3.5 py-2.5 text-sm"
                  style={delay(1600 + index * 450)}
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-land-lime text-xs font-semibold text-land-on-lime">
                    {gift.initial}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex justify-between">
                      <span>{gift.name}</span>
                      <span className="font-medium">{gift.amount}</span>
                    </span>
                    {gift.note ? (
                      <span className="block truncate text-xs text-land-muted">
                        “{gift.note}”
                      </span>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-center text-xs text-land-muted">
            This is what your friends will see.
          </p>
        </div>

        {/* Sign in */}
        <div className="order-1 mx-auto w-full max-w-sm lg:order-2">
          <h1
            className="l-fade-in font-land-sans text-[clamp(2.6rem,5vw,4rem)] leading-[0.98] font-medium tracking-[-0.05em] text-land-text"
            style={delay(0)}
          >
            Your list,{" "}
            <Mark play delay={800}>
              filling up.
            </Mark>
          </h1>
          <p
            className="l-fade-in mt-5 leading-relaxed text-land-muted"
            style={delay(200)}
          >
            Sign in to create a wishlist in a minute. Friends can gift a wish whole or
            chip in together, and every gift goes straight to your bank account, with no
            platform fee.
          </p>
          <div className="l-fade-in mt-10 space-y-5" style={delay(350)}>
            {notice}
            <LimeGoogleButton />
            <SignInFinePrint />
          </div>
        </div>
      </div>
    </div>
  );
}

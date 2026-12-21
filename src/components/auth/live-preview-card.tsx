import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

// A sample wishlist filling up with gifts: what friends see. Used by the sign-in designs.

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

export function LivePreviewCard({
  className,
  delayMs = 200,
}: {
  className?: string;
  /** when the card starts fading in; its bars and gifts follow on from it */
  delayMs?: number;
}) {
  return (
    <div
      className={cn(
        // text-land-text: readable even inside a lime panel
        "l-fade-in l-card rounded-[2rem] p-6 text-land-text sm:p-7",
        className,
      )}
      style={delay(delayMs)}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs tracking-[0.18em] text-land-muted uppercase">
            Wedding wishlist
          </p>
          <p className="mt-1 text-xl font-medium tracking-tight">Riya &amp; Arjun</p>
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
                style={{ animationDelay: `${delayMs + 600 + index * 200}ms` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-7 text-xs tracking-[0.18em] text-land-muted uppercase">Just now</p>
      <ul className="mt-3 space-y-2">
        {GIFTS.map((gift, index) => (
          <li
            key={gift.name}
            className="l-fade-in flex items-center gap-3 rounded-2xl bg-land-elevated px-3.5 py-2.5 text-sm"
            style={delay(delayMs + 1400 + index * 450)}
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
  );
}

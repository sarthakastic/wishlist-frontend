"use client";

import { ArrowRight, Check, EyeOff, HandHeart, Landmark } from "lucide-react";
import Link from "next/link";
import { Fragment, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

// `lineBreak` starts the second sentence on a new line
const HEADLINE: { word: string; accent?: boolean; lineBreak?: boolean }[] = [
  { word: "The" },
  { word: "best" },
  { word: "gifts" },
  { word: "aren’t" },
  { word: "guessed." },
  { word: "They’re", lineBreak: true },
  { word: "wished for.", accent: true },
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-4 pt-36 pb-24 sm:px-6 sm:pt-44 lg:pb-32">
      {/* Background layers */}
      <div aria-hidden className="l-grid absolute inset-0 -z-10" />
      <div aria-hidden className="l-grain absolute inset-0 -z-10" />

      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-24 sm:gap-36 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div>
          <p
            className="l-fade-in inline-flex items-center gap-2 rounded-full border border-land-border bg-land-surface/60 py-1.5 pr-4 pl-2 text-xs text-land-muted backdrop-blur"
            style={delay(0)}
          >
            <span className="l-pulse-dot size-2 rounded-full bg-land-lime" />
            Gift it whole, chip in, or give it in person
          </p>

          <h1 className="mt-7 font-land-sans text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.95] font-medium tracking-[-0.055em] text-land-text">
            {HEADLINE.map(({ word, accent, lineBreak }, index) => (
              <Fragment key={word}>
                {lineBreak ? <br /> : null}
                <span className="l-word">
                  <span style={delay(150 + index * 90)}>
                    {accent ? (
                      <span
                        data-play
                        className="l-mark font-land-serif font-normal tracking-[-0.02em] italic"
                        style={{ "--md": "1000ms" } as CSSProperties}
                      >
                        {word}
                      </span>
                    ) : (
                      word
                    )}
                  </span>
                </span>
              </Fragment>
            ))}
          </h1>

          <p
            className="l-fade-in mt-7 max-w-xl text-lg leading-relaxed text-land-muted"
            style={delay(700)}
          >
            Make a wishlist for any occasion and share one link. Friends can gift a wish
            on their own, chip in together, or reserve it to hand over in person. Every
            rupee goes straight to the wisher&apos;s bank account, with no platform fee.
          </p>

          <div
            className="l-fade-in mt-10 flex flex-wrap items-center gap-3"
            style={delay(850)}
          >
            <Link
              href="/login"
              className="l-btn-shine group inline-flex h-13 items-center gap-2 rounded-full bg-land-lime px-7 text-[0.95rem] font-medium text-land-on-lime transition-all hover:-translate-y-0.5 hover:bg-land-lime-hover"
            >
              Create your wishlist
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <a
              href="#how"
              className="inline-flex h-13 items-center rounded-full border border-land-border px-7 text-[0.95rem] text-land-text transition-colors hover:border-land-text"
            >
              See how it works
            </a>
          </div>

          <ul
            className="l-fade-in mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-land-muted"
            style={delay(1000)}
          >
            {[
              "Sign in with Google",
              "UPI, cards & netbanking",
              "Payments by Cashfree",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="size-4 text-land-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <HeroPreview />
      </div>
    </section>
  );
}

/** Illustrative wishlist card: shows what friends and the wisher see. */
function HeroPreview() {
  return (
    <div className="l-fade-in relative mx-auto w-full max-w-md" style={delay(500)}>
      <div className="l-card relative rounded-[2rem] p-6 sm:p-7">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs tracking-[0.18em] text-land-muted uppercase">
              Wedding wishlist
            </p>
            <p className="mt-1 text-xl font-medium tracking-tight">Riya &amp; Arjun</p>
          </div>
          <span className="rounded-full border border-land-border px-3 py-1 text-xs text-land-muted">
            12 wishes
          </span>
        </div>

        <div className="mt-6 rounded-2xl bg-land-elevated p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-medium">Espresso machine</p>
              <p className="mt-1 text-sm text-land-muted">14 friends chipped in</p>
            </div>
            <p className="font-land-serif text-3xl leading-none italic">₹48,000</p>
          </div>
          <div
            className="l-bar-auto mt-5 h-2 overflow-hidden rounded-full bg-land-border"
            style={{ "--w": "72%" } as CSSProperties}
          >
            <span className="block h-full rounded-full bg-land-lime" />
          </div>
          <div className="mt-3 flex justify-between text-xs text-land-muted">
            <span>₹34,560 raised</span>
            <span>72%</span>
          </div>
          <div className="mt-5 flex items-center justify-between">
            <div className="flex -space-x-2">
              {["K", "M", "S", "A"].map((initial, index) => (
                <span
                  key={initial}
                  className="grid size-8 place-items-center rounded-full border-2 border-land-elevated text-xs font-medium"
                  style={{
                    background: index === 0 ? "var(--l-lime)" : "var(--l-surface)",
                    color: index === 0 ? "var(--l-on-lime)" : "var(--l-text)",
                  }}
                >
                  {initial}
                </span>
              ))}
              <span className="grid size-8 place-items-center rounded-full border-2 border-land-elevated bg-land-surface text-[0.65rem] text-land-muted">
                +10
              </span>
            </div>
            <span className="rounded-full bg-land-lime px-4 py-2 text-xs font-medium text-land-on-lime">
              Contribute
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl border border-land-border p-4">
            <p className="truncate">Dyson airwrap</p>
            <p className="mt-1 text-xs text-land-muted">Gifted in full by Meera</p>
          </div>
          <div className="rounded-2xl border border-land-border p-4">
            <p className="truncate">Cookware set</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-land-accent">
              <HandHeart className="size-3.5 shrink-0" />
              Gifting in person
            </p>
          </div>
        </div>
      </div>

      <Sticker className="absolute -top-20 -right-3 z-10 size-24 sm:-top-28 sm:-right-12 lg:-right-4 xl:-right-16" />

      {/* Floating notifications */}
      <div
        className="l-float l-card absolute -top-12 -left-2 flex items-center gap-2 rounded-2xl px-3 py-2.5 text-xs sm:-left-12 sm:gap-3 sm:px-4 sm:text-sm"
        style={delay(0)}
      >
        <span className="grid size-8 place-items-center rounded-full bg-land-lime text-xs font-semibold text-land-on-lime">
          K
        </span>
        <div>
          <p className="font-medium">Kabir chipped in ₹2,500</p>
          <p className="text-xs text-land-muted">“Congrats, you two!”</p>
        </div>
      </div>
      <div
        className="l-float l-card absolute -right-3 bottom-24 hidden items-center gap-2 rounded-2xl px-4 py-3 text-xs sm:flex lg:-right-4 xl:-right-10"
        style={delay(1800)}
      >
        <EyeOff className="size-4 text-land-accent" />
        Anonymous gift · ₹1,000
      </div>
      <div
        className="l-float l-card absolute -bottom-8 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-2xl px-3 py-3 text-xs sm:left-6 sm:px-4"
        style={delay(900)}
      >
        <Landmark className="size-4 shrink-0 text-land-accent" />
        Settles to their bank · usually 2 working days
      </div>
    </div>
  );
}

/** Rotating lime badge: "0% fee" in the middle, a ring of text spinning around it. */
export function Sticker({
  className,
  ink = false,
}: {
  /** positioning */
  className?: string;
  /** black badge with lime text, for lime backgrounds */
  ink?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "grid size-28 place-items-center rounded-full shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)] sm:size-32",
        ink ? "bg-land-on-lime text-land-lime" : "bg-land-lime text-land-on-lime",
        className,
      )}
    >
      <svg viewBox="0 0 100 100" className="l-spin absolute inset-0 size-full">
        <defs>
          <path
            id="l-sticker-ring"
            d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
          />
        </defs>
        <text className="fill-current text-[9.5px] font-medium tracking-[0.18em] uppercase">
          <textPath href="#l-sticker-ring" textLength="236" lengthAdjust="spacing">
            No platform fee · Straight to bank ·
          </textPath>
        </text>
      </svg>
      <span className="text-center leading-none">
        <span className="block font-land-serif text-3xl italic">0%</span>
        <span className="text-[0.65rem] font-semibold tracking-[0.2em] uppercase">
          fee
        </span>
      </span>
    </div>
  );
}

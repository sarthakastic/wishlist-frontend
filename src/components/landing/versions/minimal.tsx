"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, type CSSProperties } from "react";

import { LandingNav } from "@/components/landing/landing-nav";
import { Reveal } from "@/components/landing/reveal";
import { LandingFooter, Mark } from "@/components/landing/sections";
import { cn } from "@/lib/utils";

// Design 6: quiet and minimal. Centred type, lots of space, one lime disc, occasion tabs.

const LINKS = [
  { href: "#occasions", label: "Occasions" },
  { href: "#principles", label: "Principles" },
];

const OCCASIONS = {
  Wedding: {
    title: "Ishaan & Tara",
    wishes: [
      { name: "Espresso machine", price: 48000, pct: 72 },
      { name: "Honeymoon dinner in Udaipur", price: 15000, pct: 100 },
      { name: "Linen bedding set", price: 12000, pct: 40 },
    ],
  },
  Birthday: {
    title: "Kavya turns 30",
    wishes: [
      { name: "Film camera", price: 32000, pct: 55 },
      { name: "Pottery class, 8 weeks", price: 9000, pct: 100 },
      { name: "Concert tickets", price: 7500, pct: 20 },
    ],
  },
  Housewarming: {
    title: "The Mehtas' new home",
    wishes: [
      { name: "Air purifier", price: 22000, pct: 64 },
      { name: "Dinner set for twelve", price: 14000, pct: 90 },
      { name: "Indoor plants", price: 5000, pct: 100 },
    ],
  },
  "Baby shower": {
    title: "Welcoming baby Rao",
    wishes: [
      { name: "Travel stroller", price: 28000, pct: 48 },
      { name: "Nursery rocking chair", price: 16000, pct: 75 },
      { name: "Books for the first year", price: 4000, pct: 100 },
    ],
  },
} as const;

type Occasion = keyof typeof OCCASIONS;

const PRINCIPLES = [
  {
    word: "Thoughtful",
    body: "People ask for what they'd truly use and love, so every gift lands.",
  },
  {
    word: "Together",
    body: "Gift a wish on your own, or pool with friends so big wishes come true without anyone overspending.",
  },
  {
    word: "Transparent",
    body: "No platform fee. Cashfree settles every rupee straight to the wisher's bank.",
  },
];

const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export function MinimalLanding() {
  const [occasion, setOccasion] = useState<Occasion>("Wedding");
  const list = OCCASIONS[occasion];

  return (
    <>
      <LandingNav links={LINKS} />
      <main>
        <section className="px-4 pt-40 pb-16 text-center sm:px-6 sm:pt-52">
          <p
            className="l-fade-in text-xs tracking-[0.3em] text-land-muted uppercase"
            style={{ "--d": "0ms" } as CSSProperties}
          >
            Wisho
          </p>
          <h1 className="mx-auto mt-8 max-w-4xl font-land-sans text-[clamp(2.6rem,6.4vw,5.4rem)] leading-[1] font-normal tracking-[-0.05em] text-land-text">
            <span className="l-word">
              <span style={{ "--d": "120ms" } as CSSProperties}>Wishlists,</span>
            </span>{" "}
            <span className="l-word">
              <span style={{ "--d": "240ms" } as CSSProperties}>
                <Mark play delay={900}>
                  beautifully
                </Mark>
              </span>
            </span>{" "}
            <span className="l-word">
              <span style={{ "--d": "360ms" } as CSSProperties}>shared.</span>
            </span>
          </h1>
          <p
            className="l-fade-in mx-auto mt-8 max-w-md leading-relaxed text-land-muted"
            style={{ "--d": "600ms" } as CSSProperties}
          >
            Ask for what you love. Let the people who love you give it, on their own or
            together.
          </p>
          <Link
            href="/login"
            className="l-fade-in group mt-10 inline-flex items-center gap-2 border-b border-land-text pb-1 text-sm tracking-[0.18em] uppercase transition-colors hover:border-land-lime hover:text-land-accent"
            style={{ "--d": "750ms" } as CSSProperties}
          >
            Create a wishlist
            <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </section>

        {/* Occasion tabs + example list on a lime disc */}
        <section id="occasions" className="scroll-mt-24 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <div
              role="tablist"
              aria-label="Occasion"
              className="relative z-10 flex flex-wrap justify-center gap-2"
            >
              {(Object.keys(OCCASIONS) as Occasion[]).map((name) => (
                <button
                  key={name}
                  role="tab"
                  type="button"
                  aria-selected={occasion === name}
                  onClick={() => setOccasion(name)}
                  className={cn(
                    "rounded-full px-5 py-2 text-sm transition-colors duration-300",
                    occasion === name
                      ? "bg-land-lime text-land-on-lime"
                      : "text-land-muted hover:text-land-text",
                  )}
                >
                  {name}
                </button>
              ))}
            </div>

            <div className="relative mt-24 flex justify-center">
              <div
                aria-hidden
                className="absolute top-1/2 left-1/2 size-[min(30rem,85vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-land-lime"
              />
              <div
                key={occasion}
                role="tabpanel"
                className="l-fade-in l-card relative w-full max-w-md rounded-[2rem] p-7 text-left"
                style={{ "--d": "0ms" } as CSSProperties}
              >
                <p className="text-xs tracking-[0.2em] text-land-muted uppercase">
                  {occasion}
                </p>
                <p className="mt-1 font-land-serif text-3xl italic">{list.title}</p>
                <ul className="mt-6 space-y-5">
                  {list.wishes.map((wish) => (
                    <li key={wish.name}>
                      <div className="flex items-baseline justify-between gap-4 text-sm">
                        <span>{wish.name}</span>
                        <span className="text-land-muted">{inr(wish.price)}</span>
                      </div>
                      <div className="mt-2 h-1 overflow-hidden rounded-full bg-land-border">
                        <span
                          className="block h-full rounded-full bg-land-text transition-[width] duration-1000 ease-out"
                          style={{ width: `${wish.pct}%` }}
                        />
                      </div>
                      <p className="mt-1.5 text-xs text-land-muted">
                        {wish.pct === 100 ? "Fulfilled" : `${wish.pct}% gifted`}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Principles */}
        <section id="principles" className="scroll-mt-24 px-4 py-28 sm:px-6 lg:py-36">
          <div className="mx-auto grid max-w-5xl gap-px overflow-hidden rounded-3xl border border-land-border bg-land-border md:grid-cols-3">
            {PRINCIPLES.map((principle, index) => (
              <Reveal
                key={principle.word}
                delay={index * 120}
                className="bg-land-bg p-10 text-center"
              >
                <p className="font-land-serif text-4xl italic">{principle.word}</p>
                <span className="mx-auto mt-5 block h-px w-10 bg-land-lime" />
                <p className="mt-5 leading-relaxed text-land-muted">{principle.body}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="px-4 pb-32 text-center sm:px-6">
          <Reveal>
            <h2 className="mx-auto max-w-2xl font-land-sans text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] font-normal tracking-[-0.045em] text-land-text">
              The simplest way to give something <Mark>that matters.</Mark>
            </h2>
            <Link
              href="/login"
              className="l-btn-shine group mt-10 inline-flex h-13 items-center gap-2 rounded-full bg-land-lime px-8 font-medium text-land-on-lime transition-colors hover:bg-land-lime-hover"
            >
              Begin
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </section>
      </main>
      <LandingFooter links={LINKS} />
    </>
  );
}

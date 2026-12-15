import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";

import { ThemeToggle } from "@/components/landing/landing-shell";
import { Wordmark } from "@/components/landing/landing-nav";
import { Reveal } from "@/components/landing/reveal";
import { LandingFooter } from "@/components/landing/sections";
import { cn } from "@/lib/utils";

// Design 4: a loud, poster-like page. Full-lime hero, giant all-caps type, outlined numerals.

const LINKS = [
  { href: "#steps", label: "Steps" },
  { href: "#rules", label: "Rules" },
  { href: "#questions", label: "Questions" },
];

const HERO_LINES = ["Stop", "guessing", "gifts."];

const STEPS = [
  {
    title: "Make a list",
    body: "Weddings, birthdays, new homes. Add what you actually want.",
  },
  {
    title: "Send the link",
    body: "One link for the family group. Private or public, your call.",
  },
  {
    title: "Collect the love",
    body: "One friend gifts it whole, or the crew chips in. It lands in your bank.",
  },
];

const RULES = [
  "No platform fees.",
  "No spreadsheets.",
  "No duplicate toasters.",
  "No awkward IOUs.",
];

const QUESTIONS = [
  [
    "Do you take a cut?",
    "No. Zero platform fee. The wisher gets everything friends give.",
  ],
  [
    "When does money arrive?",
    "Cashfree settles it to the wisher's bank, usually the next working day.",
  ],
  ["How do friends pay?", "UPI, cards or netbanking in Cashfree's secure checkout."],
  [
    "Can one person gift the whole thing?",
    "Yes. Tap “Gift the rest” and the wish is yours to make come true.",
  ],
  ["Can I stay anonymous?", "Yes. Hide your name when you give, even from the wisher."],
  ["Do I need an account?", "Just your Google account. It takes about a minute."],
];

const BAND_WORDS = [
  "Weddings",
  "Birthdays",
  "Housewarmings",
  "Baby showers",
  "Farewells",
  "Festivals",
];

export function PosterLanding() {
  return (
    <>
      <main>
        {/* Lime hero with its own header */}
        <section className="relative isolate overflow-hidden bg-land-lime text-land-on-lime">
          <header className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6">
            <span className="[&_a]:text-land-on-lime [&_span:last-child]:bg-land-on-lime">
              <Wordmark />
            </span>
            <div className="flex items-center gap-2">
              <span className="[&_button]:border-land-on-lime/30 [&_button]:text-land-on-lime">
                <ThemeToggle />
              </span>
              <Link
                href="/login"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-land-on-lime px-4 text-sm font-medium text-land-lime"
              >
                Start free
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </header>

          <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-16">
            <h1 className="font-land-sans text-[clamp(4.5rem,17vw,16rem)] leading-[0.8] font-semibold tracking-[-0.07em] text-land-on-lime uppercase">
              {HERO_LINES.map((line, index) => (
                <span key={line} className="l-word block">
                  <span style={{ "--d": `${index * 120}ms` } as CSSProperties}>
                    {index === 1 ? <span className="l-outline-ink">{line}</span> : line}
                  </span>
                </span>
              ))}
            </h1>

            <div className="mt-12 grid items-end gap-8 border-t-2 border-land-on-lime pt-8 md:grid-cols-[1fr_auto]">
              <p
                className="l-fade-in max-w-xl text-xl leading-snug font-medium"
                style={{ "--d": "600ms" } as CSSProperties}
              >
                Make a wishlist. Share one link. Friends gift it whole or chip in
                together, and the money goes straight to your bank. That&apos;s it.
              </p>
              <Link
                href="/login"
                className="l-fade-in group inline-flex h-16 items-center gap-3 rounded-full bg-land-on-lime px-9 text-lg font-medium text-land-lime transition-transform duration-500 hover:-translate-y-1"
                style={{ "--d": "750ms" } as CSSProperties}
              >
                Make a wishlist
                <ArrowRight className="size-5 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Sticker */}
          <div
            className="l-fade-in absolute top-28 right-6 hidden sm:block lg:top-36 lg:right-16"
            style={{ "--d": "900ms" } as CSSProperties}
          >
            <div className="l-float grid size-36 rotate-12 place-items-center rounded-full bg-land-on-lime text-center text-land-lime lg:size-44">
              <span className="font-land-sans text-2xl leading-none font-semibold tracking-tight uppercase lg:text-3xl">
                It&apos;s
                <br />
                <span className="font-land-serif text-4xl font-normal normal-case italic lg:text-5xl">
                  free
                </span>
              </span>
            </div>
          </div>
        </section>

        {/* Steps with outlined numerals */}
        <section id="steps" className="scroll-mt-6 px-4 py-24 sm:px-6 lg:py-32">
          <div className="mx-auto grid max-w-7xl border-2 border-land-text md:grid-cols-3">
            {STEPS.map((step, index) => (
              <Reveal
                key={step.title}
                delay={index * 120}
                className="border-land-text p-8 not-last:border-b-2 sm:p-10 md:not-last:border-r-2 md:not-last:border-b-0"
              >
                <p className="l-outline font-land-sans text-[7rem] leading-none font-semibold tracking-[-0.06em]">
                  0{index + 1}
                </p>
                <h2 className="mt-8 font-land-sans text-3xl font-semibold tracking-tight text-land-text uppercase">
                  {step.title}
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-land-muted">
                  {step.body}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Crossing bands */}
        <section aria-label="Occasions" className="relative h-56 overflow-hidden sm:h-64">
          <div className="l-marquee absolute top-1/2 -right-8 -left-8 -translate-y-1/2 rotate-3 bg-land-lime py-4 text-land-on-lime">
            <Band />
          </div>
          <div className="l-marquee l-marquee-reverse absolute top-1/2 -right-8 -left-8 -translate-y-1/2 -rotate-3 border-y-2 border-land-lime bg-land-bg py-4">
            <Band outline />
          </div>
        </section>

        {/* Rules */}
        <section id="rules" className="scroll-mt-6 px-4 py-24 sm:px-6 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className="inline-flex rounded-full bg-land-lime px-3 py-1 text-xs font-semibold tracking-[0.18em] text-land-on-lime uppercase">
                House rules
              </p>
            </Reveal>
            <ul className="mt-10 border-t-2 border-land-text">
              {RULES.map((rule, index) => (
                <li key={rule}>
                  <Reveal delay={index * 90}>
                    <div className="l-flood flex items-center justify-between gap-6 border-b-2 border-land-text px-2 py-6 sm:px-4">
                      <span className="font-land-sans text-[clamp(2.2rem,7vw,6rem)] leading-none font-semibold tracking-[-0.05em] uppercase">
                        {rule}
                      </span>
                      <span className="font-land-serif text-3xl italic">
                        0{index + 1}
                      </span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Questions as a grid of boxes */}
        <section id="questions" className="scroll-mt-6 px-4 pb-24 sm:px-6 lg:pb-32">
          <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
            {QUESTIONS.map(([question, answer], index) => (
              <Reveal key={question} delay={(index % 2) * 100}>
                <div className="l-lift h-full border-2 border-land-text p-8">
                  <p className="font-land-sans text-2xl font-semibold tracking-tight uppercase">
                    {question}
                  </p>
                  <p className="mt-4 text-lg leading-relaxed text-land-muted">{answer}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Giant button */}
        <Link
          href="/login"
          className="group flex min-h-[40vh] items-center justify-center gap-6 bg-land-lime px-4 text-land-on-lime transition-colors duration-500 hover:bg-land-on-lime hover:text-land-lime"
        >
          <span className="font-land-sans text-[clamp(3rem,10vw,9rem)] leading-none font-semibold tracking-[-0.06em] uppercase">
            Make one
          </span>
          <ArrowRight className="size-[clamp(3rem,8vw,7rem)] transition-transform duration-700 group-hover:translate-x-4" />
        </Link>
      </main>
      <LandingFooter links={LINKS} />
    </>
  );
}

function Band({ outline = false }: { outline?: boolean }) {
  const words = [...BAND_WORDS, ...BAND_WORDS];
  return (
    <ul className="l-marquee-track flex w-max items-center">
      {words.map((word, index) => (
        <li
          key={`${word}-${index}`}
          aria-hidden={index >= BAND_WORDS.length || undefined}
          className={cn(
            "flex items-center gap-8 pr-8 font-land-sans text-4xl font-semibold tracking-[-0.04em] whitespace-nowrap uppercase",
            outline && "l-outline",
          )}
        >
          {word}
          <span aria-hidden className="text-3xl">
            ✺
          </span>
        </li>
      ))}
    </ul>
  );
}

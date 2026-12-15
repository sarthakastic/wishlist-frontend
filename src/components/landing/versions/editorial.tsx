import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";

import { LandingNav } from "@/components/landing/landing-nav";
import { Reveal } from "@/components/landing/reveal";
import { Faq, LandingFooter, Mark } from "@/components/landing/sections";

// Design 2: an editorial, magazine-like layout. Big serif type, hairline rules, chapters.

const LINKS = [
  { href: "#chapters", label: "The method" },
  { href: "#index", label: "Index" },
  { href: "#faq", label: "FAQ" },
];

const CHAPTERS = [
  {
    numeral: "I",
    title: "Begin with the wish",
    body: "A wishlist for a wedding, a birthday, a new home. Add what you'd genuinely love, with a link and a price.",
  },
  {
    numeral: "II",
    title: "Send a single link",
    body: "Family and friends open it, see what's wanted and what's already covered. Keep it private, or let it be public.",
  },
  {
    numeral: "III",
    title: "Let the gift gather",
    body: "Each guest gives what feels right, from a small note of love to the whole thing. Progress fills as they do.",
  },
  {
    numeral: "IV",
    title: "Receive it, whole",
    body: "Cashfree settles every contribution straight to the wisher's bank account, usually the next working day.",
  },
];

const INDEX = [
  ["Gifting", "Gift a wish in full on your own, or chip in any amount alongside others."],
  ["Platform fee", "None. The wisher receives the full amount."],
  ["Payments", "UPI, cards and netbanking, through Cashfree's secure checkout."],
  ["Settlement", "Direct to the wisher's bank, usually the next working day."],
  ["Privacy", "Private or public lists; contributors can stay anonymous."],
  ["Together", "Invite collaborators to manage a list as editors or viewers."],
  ["Sign in", "With your Google account. No new password to remember."],
];

export function EditorialLanding() {
  return (
    <>
      <LandingNav links={LINKS} />
      <main>
        {/* Masthead */}
        <section className="px-4 pt-32 sm:px-6 sm:pt-40">
          <div className="mx-auto max-w-6xl">
            <div
              className="l-fade-in flex items-center justify-between border-y border-land-border py-3 text-[0.7rem] tracking-[0.25em] text-land-muted uppercase"
              style={{ "--d": "0ms" } as CSSProperties}
            >
              <span>Vol. 01</span>
              <span className="hidden sm:inline">The gifting issue</span>
              <span>Wisho</span>
            </div>

            <h1 className="mt-14 text-center font-land-sans text-[clamp(3.4rem,11vw,10rem)] leading-[0.86] font-medium tracking-[-0.06em] text-land-text">
              <span className="l-word">
                <span style={{ "--d": "150ms" } as CSSProperties}>The art of</span>
              </span>
              <br />
              <span className="l-word">
                <span style={{ "--d": "300ms" } as CSSProperties}>
                  giving{" "}
                  <Mark play delay={1100}>
                    well.
                  </Mark>
                </span>
              </span>
            </h1>

            <div
              className="l-fade-in mt-16 grid gap-10 border-t border-land-border pt-10 md:grid-cols-[1.4fr_1fr_auto] md:items-end"
              style={{ "--d": "800ms" } as CSSProperties}
            >
              <p className="l-dropcap max-w-xl text-lg leading-relaxed text-land-muted">
                Good gifts are rarely guessed. Wisho lets the people you love tell you
                exactly what they&apos;d treasure. One person can give the whole gift, or
                everyone can give together, so one meaningful gift replaces a dozen
                forgettable ones.
              </p>
              <p className="text-sm leading-relaxed text-land-muted">
                For weddings, birthdays, housewarmings and every occasion in between. Free
                to start, with no platform fee.
              </p>
              <Link
                href="/login"
                className="l-btn-shine group inline-flex h-14 items-center gap-2 rounded-full bg-land-lime px-7 font-medium text-land-on-lime transition-colors hover:bg-land-lime-hover"
              >
                Begin a list
                <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        {/* The big number */}
        <section className="px-4 py-28 sm:px-6 lg:py-36">
          <Reveal className="mx-auto grid max-w-6xl items-end gap-8 md:grid-cols-[auto_1fr]">
            <p className="font-land-serif text-[clamp(8rem,26vw,22rem)] leading-[0.75] text-land-accent italic">
              ₹0
            </p>
            <div className="border-l-2 border-land-lime pl-6 md:mb-6">
              <p className="text-xs tracking-[0.25em] text-land-muted uppercase">
                Platform fee
              </p>
              <p className="mt-3 max-w-sm text-2xl leading-snug font-medium tracking-tight">
                Every rupee a friend gives reaches the wisher. We don&apos;t take a cut.
              </p>
            </div>
          </Reveal>
        </section>

        {/* Chapters */}
        <section id="chapters" className="scroll-mt-24 px-4 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Reveal className="flex items-baseline justify-between border-b border-land-border pb-6">
              <h2 className="font-land-sans text-[clamp(2rem,4.5vw,3.4rem)] font-medium tracking-[-0.045em] text-land-text">
                The method, in <Mark>four</Mark> chapters
              </h2>
              <span className="hidden text-sm text-land-muted sm:inline">pp. 01–04</span>
            </Reveal>
            <ol>
              {CHAPTERS.map((chapter, index) => (
                <li key={chapter.numeral}>
                  <Reveal delay={index * 80}>
                    <div className="l-flood grid items-baseline gap-4 border-b border-land-border px-2 py-10 sm:grid-cols-[6rem_1fr_1.2fr] sm:px-4">
                      <span className="font-land-serif text-5xl text-land-accent italic">
                        {chapter.numeral}
                      </span>
                      <h3 className="font-land-sans text-3xl font-medium tracking-tight text-land-text">
                        {chapter.title}
                      </h3>
                      <p className="leading-relaxed text-land-muted">{chapter.body}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Pull quote */}
        <section className="px-4 py-28 sm:px-6 lg:py-40">
          <Reveal className="mx-auto max-w-4xl border-y border-land-border py-16 text-center">
            <p className="font-land-serif text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.1] text-land-text italic">
              “The best gifts aren&apos;t guessed. They&apos;re{" "}
              <span className="not-italic">
                <Mark>wished for.</Mark>
              </span>
              ”
            </p>
          </Reveal>
        </section>

        {/* Index */}
        <section id="index" className="scroll-mt-24 px-4 pb-28 sm:px-6 lg:pb-36">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <Reveal>
              <p className="text-xs tracking-[0.25em] text-land-muted uppercase">Index</p>
              <h2 className="mt-4 font-land-sans text-[clamp(2rem,4.5vw,3.4rem)] leading-none font-medium tracking-[-0.045em] text-land-text">
                The fine print, <Mark>briefly.</Mark>
              </h2>
            </Reveal>
            <dl className="border-t border-land-border">
              {INDEX.map(([term, detail], index) => (
                <Reveal key={term} delay={index * 60}>
                  <div className="grid gap-2 border-b border-land-border py-5 sm:grid-cols-[10rem_1fr]">
                    <dt className="text-sm tracking-[0.12em] text-land-muted uppercase">
                      {term}
                    </dt>
                    <dd className="text-lg">{detail}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        <Faq />

        {/* Closing line */}
        <section className="px-4 pb-32 sm:px-6">
          <Reveal className="mx-auto max-w-6xl border-t border-land-border pt-16">
            <Link
              href="/login"
              className="group flex items-end justify-between gap-6 font-land-sans text-[clamp(2.8rem,9vw,8rem)] leading-[0.9] font-medium tracking-[-0.06em] text-land-text"
            >
              <span className="l-underline pb-2">Begin your list</span>
              <span className="grid size-[0.8em] shrink-0 place-items-center rounded-full bg-land-lime text-land-on-lime transition-transform duration-700 group-hover:-rotate-45">
                <ArrowRight className="size-[0.45em]" />
              </span>
            </Link>
          </Reveal>
        </section>
      </main>
      <LandingFooter links={LINKS} />
    </>
  );
}

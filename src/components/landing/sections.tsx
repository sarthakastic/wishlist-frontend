import {
  ArrowRight,
  CreditCard,
  EyeOff,
  Gift,
  HandHeart,
  Landmark,
  Link2,
  Lock,
  MessageCircleHeart,
  Percent,
  Plus,
  Users,
} from "lucide-react";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { Wordmark } from "@/components/landing/landing-nav";
import { Reveal } from "@/components/landing/reveal";
import { BusinessInfo } from "@/components/legal/business-info";
import { BUSINESS, LEGAL_LINKS } from "@/lib/business";
import { cn } from "@/lib/utils";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center rounded-full bg-land-lime px-3 py-1 text-[0.7rem] font-semibold tracking-[0.18em] text-land-on-lime uppercase">
      {children}
    </p>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-5 max-w-3xl font-land-sans text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02] font-medium tracking-[-0.045em] text-land-text max-[319px]:text-3xl">
      {children}
    </h2>
  );
}

/**
 * Words on a lime highlighter block. It sweeps in when a surrounding Reveal is shown,
 * or right away with `play` (for content above the fold). `ink` = black block with
 * lime text, for lime panels.
 */
export function Mark({
  children,
  ink = false,
  play = false,
  delay = 450,
}: {
  children: ReactNode;
  ink?: boolean;
  play?: boolean;
  /** milliseconds before the highlighter sweeps in */
  delay?: number;
}) {
  return (
    <span
      data-play={play || undefined}
      className={cn(
        "l-mark font-land-serif font-normal tracking-[-0.02em] italic",
        ink && "l-mark-ink",
      )}
      style={{ "--md": `${delay}ms` } as CSSProperties}
    >
      {children}
    </span>
  );
}

/** Surface card that lifts with a lime edge on hover. */
export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("l-card l-lift group rounded-3xl", className)}>{children}</div>
  );
}

/** Solid lime icon tile. */
export function IconTile({ children }: { children: ReactNode }) {
  return (
    <span className="grid size-12 place-items-center rounded-2xl bg-land-lime text-land-on-lime">
      {children}
    </span>
  );
}

// ---------------------------------------------------------------- Occasions

const OCCASIONS = [
  "Weddings",
  "Birthdays",
  "Housewarmings",
  "Baby showers",
  "Anniversaries",
  "Graduations",
  "Farewells",
  "Festivals",
];

export function OccasionsMarquee() {
  return (
    <section
      id="occasions"
      aria-label="Occasions"
      className="scroll-mt-24 overflow-hidden py-16"
    >
      <div className="l-marquee -mx-4 -rotate-2 bg-land-lime py-6 text-land-on-lime">
        <ul className="l-marquee-track flex w-max items-center">
          {[...OCCASIONS, ...OCCASIONS].map((occasion, index) => (
            <li
              key={`${occasion}-${index}`}
              aria-hidden={index >= OCCASIONS.length || undefined}
              className="flex items-center gap-10 pr-10 text-[clamp(1.6rem,3.4vw,2.6rem)] font-medium tracking-[-0.04em] whitespace-nowrap"
            >
              {index % 2 === 1 ? (
                <span className="font-land-serif font-normal tracking-[-0.02em] italic">
                  {occasion}
                </span>
              ) : (
                occasion
              )}
              <span aria-hidden className="size-2.5 rotate-45 bg-land-on-lime" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- How it works

const STEPS = [
  {
    icon: Plus,
    title: "Create a wishlist",
    body: "Pick an occasion and add the things you’d truly love, from a coffee machine to a weekend away. Keep it private or make it public.",
  },
  {
    icon: Link2,
    title: "Share one link",
    body: "Send it to family and friends. Invite a partner or sibling to help manage the list with you.",
  },
  {
    icon: Gift,
    title: "Friends gift it",
    body: "One friend can gift a whole wish, many can each put in any amount, or someone can reserve it to give in person. Cashfree sends the money straight to your bank account.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 px-4 py-28 sm:px-6 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>How it works</Eyebrow>
          <SectionTitle>
            Three steps from <Mark>“what do I get them?”</Mark> to the perfect gift.
          </SectionTitle>
        </Reveal>

        <ol className="mt-16 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 120} className="h-full">
                <Card className="flex h-full flex-col p-8">
                  <div className="flex items-center justify-between">
                    <IconTile>
                      <step.icon className="size-5" />
                    </IconTile>
                    <span className="font-land-serif text-5xl leading-none text-land-border italic transition-colors duration-500 group-hover:text-land-lime">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-10 font-land-sans text-2xl font-medium tracking-tight text-land-text">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-land-muted">{step.body}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- Features (bento)

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 px-4 pb-28 sm:px-6 lg:pb-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>Why Wisho</Eyebrow>
          <SectionTitle>
            Gift it <Mark>whole,</Mark> or gift it together.
          </SectionTitle>
        </Reveal>

        <div className="mt-16 grid gap-5 md:grid-cols-6">
          {/* Solo or group gifting: large card with a live-looking progress bar */}
          <Reveal className="md:col-span-4">
            <Card className="flex h-full flex-col justify-between gap-10 p-8 sm:p-10">
              <div>
                <IconTile>
                  <Users className="size-5" />
                </IconTile>
                <h3 className="mt-6 font-land-sans text-3xl font-medium tracking-tight text-land-text">
                  One gift, or many hands
                </h3>
                <p className="mt-3 max-w-md leading-relaxed text-land-muted">
                  Gift a wish in full yourself, or let ten friends make one great gift
                  happen instead of ten small ones. Everyone sees how close it is.
                </p>
              </div>
              <div className="rounded-2xl bg-land-elevated p-5">
                <div className="flex items-baseline justify-between text-sm">
                  <span>Weekend in Goa</span>
                  <span className="text-land-muted">₹27,300 of ₹42,000</span>
                </div>
                <Reveal
                  base="l-bar"
                  className="mt-4 h-2.5 overflow-hidden rounded-full bg-land-border"
                  style={{ "--w": "65%" } as CSSProperties}
                >
                  <span className="block h-full rounded-full bg-land-lime" />
                </Reveal>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={120} className="md:col-span-2">
            <Card className="h-full p-8">
              <IconTile>
                <Landmark className="size-5" />
              </IconTile>
              <h3 className="mt-6 font-land-sans text-2xl font-medium tracking-tight text-land-text">
                Straight to their bank
              </h3>
              <p className="mt-3 leading-relaxed text-land-muted">
                Cashfree splits each payment and settles it to the wisher’s account,
                usually within 2 working days. Wisho never holds the money.
              </p>
            </Card>
          </Reveal>

          <Reveal className="md:col-span-2">
            <Card className="h-full p-8">
              <IconTile>
                <Percent className="size-5" />
              </IconTile>
              <h3 className="mt-6 font-land-sans text-2xl font-medium tracking-tight text-land-text">
                No platform fee
              </h3>
              <p className="mt-3 leading-relaxed text-land-muted">
                Friends pay exactly what they choose, and the wisher receives all of it.
              </p>
            </Card>
          </Reveal>

          <Reveal delay={120} className="md:col-span-2">
            <Card className="h-full p-8">
              <IconTile>
                <MessageCircleHeart className="size-5" />
              </IconTile>
              <h3 className="mt-6 font-land-sans text-2xl font-medium tracking-tight text-land-text">
                Notes that matter
              </h3>
              <p className="mt-3 leading-relaxed text-land-muted">
                Add a message with every gift, or{" "}
                <EyeOff className="inline size-4 align-[-2px]" /> stay anonymous.
              </p>
            </Card>
          </Reveal>

          <Reveal delay={240} className="md:col-span-2">
            <Card className="h-full p-8">
              <IconTile>
                <Lock className="size-5" />
              </IconTile>
              <h3 className="mt-6 font-land-sans text-2xl font-medium tracking-tight text-land-text">
                Private or public
              </h3>
              <p className="mt-3 leading-relaxed text-land-muted">
                Share only with the people you choose, and add collaborators as editors or
                viewers.
              </p>
            </Card>
          </Reveal>

          {/* Gift in person: reserve a wish instead of paying online */}
          <Reveal className="md:col-span-6">
            <Card className="grid h-full items-center gap-8 p-8 sm:p-10 md:grid-cols-[1fr_auto]">
              <div>
                <IconTile>
                  <HandHeart className="size-5" />
                </IconTile>
                <h3 className="mt-6 font-land-sans text-3xl font-medium tracking-tight text-land-text">
                  Rather give it in person?
                </h3>
                <p className="mt-3 max-w-xl leading-relaxed text-land-muted">
                  Reserve a wish and hand it over yourself. Nobody else can buy it or chip
                  in while it’s reserved, so there are no duplicates. The wisher sees it’s
                  taken care of, but not by whom.
                </p>
              </div>
              <div className="w-full max-w-sm rounded-2xl bg-land-elevated p-5 md:w-80">
                <div className="flex items-baseline justify-between text-sm">
                  <span>Cookware set</span>
                  <span className="text-land-muted">₹18,500</span>
                </div>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-land-lime px-3 py-1 text-xs font-medium text-land-on-lime">
                  <HandHeart className="size-3.5" />
                  Reserved to gift in person
                </p>
              </div>
            </Card>
          </Reveal>

          {/* Payments: wide card on lime */}
          <Reveal className="md:col-span-6">
            <div className="relative overflow-hidden rounded-3xl bg-land-lime p-8 text-land-on-lime sm:p-10">
              <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
                <div>
                  <CreditCard className="size-6" />
                  <h3 className="mt-6 font-land-sans text-3xl font-medium tracking-tight text-land-on-lime">
                    Pay any way you like, securely.
                  </h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-land-on-lime/75">
                    UPI, cards and netbanking through Cashfree’s secure checkout. Card and
                    bank details go to Cashfree only; Wisho never sees them.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {["UPI", "Cards", "Netbanking", "Wallets"].map((method) => (
                    <span
                      key={method}
                      className="rounded-full border border-land-on-lime/20 px-4 py-2 text-sm font-medium"
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- Statement

const STATEMENT =
  "No more duplicate toasters. No more guessing. Just the gifts people actually wish for.";

export function Statement() {
  const words = STATEMENT.split(" ");
  return (
    <section className="px-4 py-28 sm:px-6 lg:py-40">
      <Reveal base="l-statement" className="mx-auto max-w-5xl">
        <p className="text-center font-land-sans text-[clamp(2rem,5.4vw,4.4rem)] leading-[1.08] font-medium tracking-[-0.045em]">
          {words.map((word, index) => (
            <span
              key={`${word}-${index}`}
              style={{ "--d": `${index * 60}ms` } as CSSProperties}
            >
              {word === "actually" ? (
                // Highlighter sweeps in once the sentence has lit up
                <span
                  className="l-mark font-land-serif font-normal tracking-[-0.02em] italic"
                  style={{ "--md": `${words.length * 60 + 200}ms` } as CSSProperties}
                >
                  {word}
                </span>
              ) : (
                word
              )}{" "}
            </span>
          ))}
        </p>
      </Reveal>
    </section>
  );
}

// ---------------------------------------------------------------- FAQ

const FAQS = [
  {
    q: "Does Wisho take a cut of the gifts?",
    a: "No. There is no platform fee: contributors pay exactly the amount they choose and the wisher receives all of it.",
  },
  {
    q: "When does the money reach the wisher?",
    a: "Payments are handled by Cashfree, which settles each contribution to the wisher’s bank account, usually within 2 working days.",
  },
  {
    q: "How do I start receiving contributions?",
    a: "Add your bank account or UPI ID and PAN once under Settings. Cashfree verifies the account with a small test deposit, and friends can contribute as soon as it’s active.",
  },
  {
    q: "Can I gift a whole wish by myself?",
    a: "Yes. Choose “Gift the rest” to cover everything that’s left in one go. The wish is marked fulfilled as soon as it’s fully funded.",
  },
  {
    q: "Can I give a gift in person instead of paying online?",
    a: "Yes. Choose “Gift in person” on a wish nobody has chipped in for yet. It’s reserved for you for 30 days, so no one else buys it or pays towards it, and you can release it any time. The wisher sees that it’s reserved, but not by whom.",
  },
  {
    q: "Can I gift anonymously?",
    a: "Yes. Turn on “Hide my name” when you contribute, and your name won’t be shown to anyone else, including the wisher.",
  },
  {
    q: "Is it safe to pay?",
    a: "You pay in Cashfree’s secure checkout using UPI, cards or netbanking. Wisho never sees or stores your card or bank details.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 px-4 pb-28 sm:px-6 lg:pb-36">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <Eyebrow>Questions</Eyebrow>
          <SectionTitle>
            Good to <Mark>know.</Mark>
          </SectionTitle>
        </Reveal>
        <div className="divide-y divide-land-border border-y border-land-border">
          {FAQS.map((faq, index) => (
            <Reveal key={faq.q} delay={index * 80}>
              <details className="l-faq group" name="faq">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium tracking-tight">
                  {faq.q}
                  <span className="l-faq-icon grid size-9 shrink-0 place-items-center rounded-full border border-land-border transition-all duration-500">
                    <Plus className="size-4" />
                  </span>
                </summary>
                <div className="l-faq-body">
                  <p className="overflow-hidden pr-12 leading-relaxed text-land-muted">
                    <span className="block pb-6">{faq.a}</span>
                  </p>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- Final call to action + footer

export function FinalCta() {
  return (
    <section className="px-4 pb-24 sm:px-6">
      <Reveal className="mx-auto max-w-6xl">
        <div
          className="relative isolate overflow-hidden rounded-[2.5rem] bg-land-lime px-6 py-20 text-center text-land-on-lime sm:px-12 sm:py-28"
          style={{ "--l-grid": "rgb(9 11 11 / 0.08)" } as CSSProperties}
        >
          <div aria-hidden className="l-grid absolute inset-0 -z-10" />
          <h2 className="mx-auto max-w-3xl font-land-sans text-[clamp(2.4rem,6vw,4.8rem)] leading-[0.98] font-medium tracking-[-0.05em] text-land-on-lime">
            Make your next gift the one they <Mark ink>wished</Mark> for.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lg text-land-on-lime/70">
            Free to create. Takes a minute with your Google account.
          </p>
          <Link
            href="/login"
            className="group mt-10 inline-flex h-14 items-center gap-2 rounded-full bg-land-on-lime px-8 font-medium text-land-lime transition-transform duration-500 hover:-translate-y-0.5"
          >
            Start your wishlist
            <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

const FOOTER_LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/#faq", label: "FAQ" },
];

export function LandingFooter({
  links = FOOTER_LINKS,
}: {
  /** In-page anchors; each landing version has its own sections */
  links?: { href: string; label: string }[];
}) {
  return (
    // Extra bottom padding keeps the last line clear of the floating design switcher
    <footer className="border-t border-land-border px-4 pt-14 pb-24 text-sm text-land-muted sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr_auto] lg:gap-16">
          <div>
            <Wordmark />
            <p className="mt-3">Give what they truly wish for.</p>
          </div>

          <section aria-labelledby="footer-business">
            <h2
              id="footer-business"
              className="font-land-sans text-base font-medium text-land-text"
            >
              Business information
            </h2>
            <BusinessInfo className="mt-5" />
          </section>

          <nav aria-label="Footer">
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-1">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="l-underline pb-0.5 hover:text-land-text"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="l-underline pb-0.5 hover:text-land-text">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/login" className="l-underline pb-0.5 hover:text-land-text">
                  Sign in
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-12 border-t border-land-border pt-6">© {BUSINESS.name}</p>
      </div>
    </footer>
  );
}

"use client";

import {
  ArrowRight,
  CreditCard,
  EyeOff,
  Landmark,
  Link2,
  Lock,
  Plus,
  Gift,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";

import { LandingNav } from "@/components/landing/landing-nav";
import { Reveal } from "@/components/landing/reveal";
import {
  Eyebrow,
  LandingFooter,
  Mark,
  SectionTitle,
} from "@/components/landing/sections";
import { cn } from "@/lib/utils";

// Design 3: product-first. An interactive "try giving" demo, then a bento grid.

const LINKS = [
  { href: "#demo", label: "Try it" },
  { href: "#perks", label: "Perks" },
  { href: "#steps", label: "Steps" },
];

const inr = (value: number) => `₹${value.toLocaleString("en-IN")}`;

const TARGET = 30000;
const RAISED = 18000;
const MESSAGES = ["Happy birthday! 🎂", "Enjoy every song 🎧", "From all of us 💛"];

export function TryItLanding() {
  return (
    <>
      <LandingNav links={LINKS} />
      <main>
        <section
          id="demo"
          className="relative isolate overflow-hidden px-4 pt-36 pb-24 sm:px-6 sm:pt-44"
        >
          <div aria-hidden className="l-grid absolute inset-0 -z-10" />
          <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
            <div>
              <p
                className="l-fade-in inline-flex rounded-full bg-land-lime px-3 py-1 text-[0.7rem] font-semibold tracking-[0.18em] text-land-on-lime uppercase"
                style={{ "--d": "0ms" } as CSSProperties}
              >
                Try it, right here
              </p>
              <h1 className="mt-7 font-land-sans text-[clamp(3rem,7vw,5.8rem)] leading-[0.95] font-medium tracking-[-0.055em] text-land-text">
                <span className="l-word">
                  <span style={{ "--d": "120ms" } as CSSProperties}>One wish.</span>
                </span>
                <br />
                <span className="l-word">
                  <span style={{ "--d": "260ms" } as CSSProperties}>
                    <Mark play delay={1000}>
                      Many hands.
                    </Mark>
                  </span>
                </span>
              </h1>
              <p
                className="l-fade-in mt-7 max-w-lg text-lg leading-relaxed text-land-muted"
                style={{ "--d": "600ms" } as CSSProperties}
              >
                This is what giving on Wisho feels like. Slide to put in a part, or tap
                “Gift the rest” to make the whole wish come true yourself. The real thing
                takes about as long.
              </p>
              <div
                className="l-fade-in mt-10 flex flex-wrap gap-3"
                style={{ "--d": "750ms" } as CSSProperties}
              >
                <Link
                  href="/login"
                  className="l-btn-shine group inline-flex h-13 items-center gap-2 rounded-full bg-land-lime px-7 font-medium text-land-on-lime transition-colors hover:bg-land-lime-hover"
                >
                  Make your own wishlist
                  <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <GiftDemo />
          </div>
        </section>

        <Perks />
        <Steps />

        <section className="px-4 pb-24 sm:px-6">
          <Reveal className="mx-auto max-w-6xl">
            <div className="grid items-center gap-8 rounded-[2rem] bg-land-lime p-8 text-land-on-lime sm:p-12 md:grid-cols-[1fr_auto]">
              <h2 className="font-land-sans text-[clamp(2rem,4.5vw,3.6rem)] leading-[1] font-medium tracking-[-0.045em] text-land-on-lime">
                Your turn to be on the receiving end.
              </h2>
              <Link
                href="/login"
                className="group inline-flex h-14 items-center gap-2 rounded-full bg-land-on-lime px-8 font-medium text-land-lime transition-transform duration-500 hover:-translate-y-0.5"
              >
                Start free
                <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
      <LandingFooter links={LINKS} />
    </>
  );
}

/** A playable contribution card. Purely a demo: nothing is sent or charged. */
function GiftDemo() {
  const max = TARGET - RAISED;
  const [amount, setAmount] = useState(2500);
  const [message, setMessage] = useState(MESSAGES[0]);
  const [anonymous, setAnonymous] = useState(false);
  const [given, setGiven] = useState(false);

  const before = (RAISED / TARGET) * 100;
  const after = ((RAISED + amount) / TARGET) * 100;

  return (
    <div
      className="l-fade-in l-card relative rounded-[2rem] p-6 sm:p-8"
      style={{ "--d": "400ms" } as CSSProperties}
    >
      <span className="absolute -top-3 right-6 rounded-full border border-land-border bg-land-bg px-3 py-1 text-[0.65rem] tracking-[0.18em] text-land-muted uppercase">
        Demo · no payment
      </span>

      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.18em] text-land-muted uppercase">
            Aanya&apos;s 25th
          </p>
          <p className="mt-1 text-2xl font-medium tracking-tight">
            Noise-cancelling headphones
          </p>
        </div>
        <p className="font-land-serif text-3xl italic">{inr(TARGET)}</p>
      </div>

      {/* Progress: raised so far + your part (striped) */}
      <div className="mt-6 h-3 overflow-hidden rounded-full bg-land-border">
        <div className="flex h-full">
          <span className="h-full bg-land-lime" style={{ width: `${before}%` }} />
          <span
            className="l-stripes h-full transition-[width] duration-500 ease-out"
            style={{ width: `${after - before}%` }}
          />
        </div>
      </div>
      <div className="mt-3 flex justify-between text-sm text-land-muted">
        <span>
          {inr(RAISED)} raised
          <span className="text-land-text"> + {inr(amount)} from you</span>
        </span>
        <span className="font-medium text-land-text tabular-nums">
          {Math.round(after)}%
        </span>
      </div>

      <label className="mt-8 block">
        <span className="flex items-baseline justify-between">
          <span className="text-sm text-land-muted">Your gift</span>
          <span className="font-land-serif text-4xl italic tabular-nums">
            {inr(amount)}
          </span>
        </span>
        <input
          type="range"
          min={500}
          max={max}
          step={500}
          value={amount}
          onChange={(event) => {
            setAmount(Number(event.target.value));
            setGiven(false);
          }}
          className="mt-3 w-full accent-[var(--l-lime)]"
          aria-label="Gift amount"
        />
      </label>
      <button
        type="button"
        onClick={() => setAmount(max)}
        className="mt-1 text-sm text-land-accent underline-offset-4 hover:underline"
      >
        Gift the rest ({inr(max)})
      </button>

      <div className="mt-6 flex flex-wrap gap-2">
        {MESSAGES.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setMessage(option)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
              message === option
                ? "border-land-lime bg-land-lime text-land-on-lime"
                : "border-land-border text-land-muted hover:text-land-text",
            )}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setAnonymous((value) => !value)}
          aria-pressed={anonymous}
          className="flex items-center gap-2 text-sm text-land-muted"
        >
          <span
            className={cn(
              "relative h-6 w-10 rounded-full transition-colors",
              anonymous ? "bg-land-lime" : "bg-land-border",
            )}
          >
            <span
              className={cn(
                "absolute top-1 size-4 rounded-full bg-land-text transition-all",
                anonymous ? "left-5 bg-land-on-lime" : "left-1",
              )}
            />
          </span>
          Hide my name
        </button>
        <button
          type="button"
          onClick={() => setGiven(true)}
          className="l-btn-shine rounded-full bg-land-lime px-6 py-3 text-sm font-medium text-land-on-lime transition-colors hover:bg-land-lime-hover"
        >
          Gift {inr(amount)}
        </button>
      </div>

      <p
        aria-live="polite"
        className={cn(
          "mt-5 rounded-2xl bg-land-elevated px-4 py-3 text-sm transition-opacity duration-500",
          given ? "opacity-100" : "opacity-0",
        )}
      >
        {anonymous ? "Someone" : "You"} gave {inr(amount)} · “{message}”. In the real app,
        Cashfree&apos;s checkout opens here.
      </p>
    </div>
  );
}

function Perks() {
  return (
    <section id="perks" className="scroll-mt-24 px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>Perks</Eyebrow>
          <SectionTitle>
            Small details that make it <Mark>feel easy.</Mark>
          </SectionTitle>
        </Reveal>

        <div className="mt-14 grid auto-rows-[minmax(11rem,auto)] gap-4 md:grid-cols-4">
          <Reveal className="md:col-span-2 md:row-span-2">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-land-lime p-8 text-land-on-lime">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase">
                Platform fee
              </p>
              <div>
                <p className="font-land-serif text-[7rem] leading-none italic">₹0</p>
                <p className="mt-2 max-w-xs text-lg">
                  Friends pay what they choose. The wisher receives all of it.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={80} className="md:col-span-2">
            <Tile icon={<Landmark className="size-5" />} title="Straight to the bank">
              Cashfree settles each gift to the wisher&apos;s account, usually the next
              working day.
            </Tile>
          </Reveal>
          <Reveal delay={160}>
            <Tile icon={<EyeOff className="size-5" />} title="Anonymous">
              Give without your name showing.
            </Tile>
          </Reveal>
          <Reveal delay={240}>
            <Tile icon={<Lock className="size-5" />} title="Private lists">
              Only people you share with.
            </Tile>
          </Reveal>
          <Reveal className="md:col-span-2">
            <Tile icon={<CreditCard className="size-5" />} title="Pay your way">
              <span className="mt-1 flex flex-wrap gap-2">
                {["UPI", "Cards", "Netbanking"].map((method) => (
                  <span
                    key={method}
                    className="rounded-full border border-land-border px-3 py-1 text-xs"
                  >
                    {method}
                  </span>
                ))}
              </span>
            </Tile>
          </Reveal>
          <Reveal delay={80}>
            <Tile icon={<Users className="size-5" />} title="Co-hosts">
              Add collaborators to help manage.
            </Tile>
          </Reveal>
          <Reveal delay={160}>
            <Tile icon={<Gift className="size-5" />} title="Gift it whole">
              Cover the full wish in one go.
            </Tile>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Tile({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="l-card l-lift flex h-full flex-col justify-between gap-6 rounded-3xl p-6">
      <span className="grid size-11 place-items-center rounded-2xl bg-land-lime text-land-on-lime">
        {icon}
      </span>
      <div>
        <p className="text-lg font-medium tracking-tight">{title}</p>
        <div className="mt-1 text-sm leading-relaxed text-land-muted">{children}</div>
      </div>
    </div>
  );
}

const STEPS = [
  { icon: Plus, title: "Add wishes", body: "Name, price, a link." },
  { icon: Link2, title: "Share the link", body: "To the family group." },
  { icon: Landmark, title: "Get paid out", body: "Straight to your bank." },
];

function Steps() {
  return (
    <section id="steps" className="scroll-mt-24 px-4 pb-24 sm:px-6 lg:pb-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>Three steps</Eyebrow>
        </Reveal>
        <ol className="relative mt-10 grid gap-10 md:grid-cols-3">
          <span
            aria-hidden
            className="absolute top-7 right-[16%] left-[16%] hidden h-px bg-land-border md:block"
          />
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative text-center">
              <Reveal delay={index * 140}>
                <span className="relative mx-auto grid size-14 place-items-center rounded-full bg-land-lime text-land-on-lime ring-8 ring-land-bg">
                  <step.icon className="size-5" />
                </span>
                <p className="mt-6 text-2xl font-medium tracking-tight">{step.title}</p>
                <p className="mt-1 text-land-muted">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

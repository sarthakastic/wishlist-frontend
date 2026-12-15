"use client";

import { ArrowRight, Check, Gift, Landmark, Link2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { LandingNav } from "@/components/landing/landing-nav";
import { Reveal } from "@/components/landing/reveal";
import { Faq, LandingFooter, Mark } from "@/components/landing/sections";
import { cn } from "@/lib/utils";

// Design 5: scroll storytelling. A sticky phone changes as four short chapters scroll by.

const LINKS = [
  { href: "#story", label: "The story" },
  { href: "#faq", label: "FAQ" },
];

const CHAPTERS = [
  {
    kicker: "Monday, 9:12 pm",
    title: "Riya makes a wedding wishlist.",
    body: "An espresso machine, a weekend in Goa, a new set of cookware. Each with a price and a link, so nobody has to guess.",
  },
  {
    kicker: "Monday, 9:15 pm",
    title: "She drops one link in the family group.",
    body: "No forwarding spreadsheets or bank details around. Everyone sees the same list and what's already covered.",
  },
  {
    kicker: "That week",
    title: "Friends gift it, whole or in part.",
    body: "Her uncle gifts the cookware set on his own. Others put in ₹500 with a note, a couple stay anonymous, and the bar fills up.",
  },
  {
    kicker: "Next working day",
    title: "It lands in her bank. All of it.",
    body: "Cashfree settles each contribution straight to Riya's account. No platform fee, nothing held in between.",
  },
];

export function StoryLanding() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  // The chapter crossing the middle of the screen drives the phone
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            setActive(Number((entry.target as HTMLElement).dataset.step));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    stepRefs.current.forEach((element) => element && observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <LandingNav links={LINKS} />
      <main>
        {/* Hero */}
        <section className="relative isolate overflow-hidden px-4 pt-36 pb-20 text-center sm:px-6 sm:pt-48">
          <div aria-hidden className="l-grid absolute inset-0 -z-10" />
          <p
            className="l-fade-in mx-auto inline-flex rounded-full bg-land-lime px-3 py-1 text-[0.7rem] font-semibold tracking-[0.18em] text-land-on-lime uppercase"
            style={{ "--d": "0ms" } as CSSProperties}
          >
            A gift story
          </p>
          <h1 className="mx-auto mt-8 max-w-5xl font-land-sans text-[clamp(2.8rem,7vw,6rem)] leading-[0.95] font-medium tracking-[-0.055em] text-land-text">
            <span className="l-word">
              <span style={{ "--d": "120ms" } as CSSProperties}>How one link became</span>
            </span>{" "}
            <span className="l-word">
              <span style={{ "--d": "260ms" } as CSSProperties}>
                <Mark play delay={1000}>
                  the perfect gift.
                </Mark>
              </span>
            </span>
          </h1>
          <p
            className="l-fade-in mx-auto mt-7 max-w-xl text-lg leading-relaxed text-land-muted"
            style={{ "--d": "650ms" } as CSSProperties}
          >
            Four moments, one wedding, zero awkward conversations about money. Scroll to
            see how Wisho works.
          </p>
          <a
            href="#story"
            className="l-fade-in mt-10 inline-flex h-12 items-center gap-2 rounded-full border border-land-border px-6 text-sm transition-colors hover:border-land-lime"
            style={{ "--d": "800ms" } as CSSProperties}
          >
            Start the story ↓
          </a>
        </section>

        {/* Sticky story */}
        <section id="story" className="scroll-mt-20 px-4 pb-24 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-20">
            <div className="lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)] lg:self-start">
              <div className="flex h-full items-center justify-center">
                <Phone active={active} />
              </div>
            </div>

            <div>
              {CHAPTERS.map((chapter, index) => (
                <div
                  key={chapter.title}
                  ref={(element) => {
                    stepRefs.current[index] = element;
                  }}
                  data-step={index}
                  className="flex min-h-[70vh] flex-col justify-center py-12"
                >
                  <div
                    className={cn(
                      "transition-all duration-700",
                      active === index ? "opacity-100" : "opacity-30 lg:translate-x-2",
                    )}
                  >
                    <p className="flex items-center gap-3 text-sm text-land-muted">
                      <span
                        className={cn(
                          "grid size-8 place-items-center rounded-full text-xs font-semibold transition-colors duration-500",
                          active >= index
                            ? "bg-land-lime text-land-on-lime"
                            : "border border-land-border",
                        )}
                      >
                        {index + 1}
                      </span>
                      {chapter.kicker}
                    </p>
                    <h2 className="mt-6 font-land-sans text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] font-medium tracking-[-0.045em] text-land-text">
                      {chapter.title}
                    </h2>
                    <p className="mt-5 max-w-md text-lg leading-relaxed text-land-muted">
                      {chapter.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Your turn */}
        <section className="px-4 pb-28 sm:px-6">
          <Reveal className="mx-auto max-w-6xl">
            <div className="rounded-[2.5rem] bg-land-lime px-6 py-20 text-center text-land-on-lime sm:px-12">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase">
                Chapter five
              </p>
              <h2 className="mx-auto mt-5 max-w-3xl font-land-sans text-[clamp(2.4rem,6vw,4.8rem)] leading-[0.98] font-medium tracking-[-0.05em] text-land-on-lime">
                Your story starts with <Mark ink>one list.</Mark>
              </h2>
              <Link
                href="/login"
                className="group mt-10 inline-flex h-14 items-center gap-2 rounded-full bg-land-on-lime px-8 font-medium text-land-lime transition-transform duration-500 hover:-translate-y-0.5"
              >
                Write yours
                <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </section>

        <Faq />
      </main>
      <LandingFooter links={LINKS} />
    </>
  );
}

/** Phone mock: one screen per chapter, cross-fading as you scroll. */
function Phone({ active }: { active: number }) {
  const screens = [
    <ListScreen key="list" />,
    <ChatScreen key="chat" />,
    <ProgressScreen key="progress" active={active === 2} />,
    <BankScreen key="bank" />,
  ];

  return (
    <div className="relative h-[34rem] w-[17.5rem] rounded-[3rem] border border-land-border bg-land-surface p-3 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)]">
      <div className="absolute top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-land-bg" />
      <div className="relative h-full overflow-hidden rounded-[2.4rem] bg-land-bg">
        {screens.map((screen, index) => (
          <div
            key={index}
            aria-hidden={active !== index}
            className={cn(
              "absolute inset-0 px-5 pt-12 pb-6 transition-all duration-700 ease-out",
              active === index
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-6 opacity-0",
            )}
          >
            {screen}
          </div>
        ))}
      </div>
    </div>
  );
}

function ScreenTitle({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-xs tracking-[0.16em] text-land-muted uppercase">
      <span className="grid size-6 place-items-center rounded-full bg-land-lime text-land-on-lime">
        {icon}
      </span>
      {children}
    </div>
  );
}

function ListScreen() {
  return (
    <div>
      <ScreenTitle icon={<Gift className="size-3" />}>New wishlist</ScreenTitle>
      <p className="mt-4 text-xl font-medium tracking-tight">
        Riya &amp; Arjun&apos;s wedding
      </p>
      <ul className="mt-5 space-y-2.5 text-sm">
        {[
          ["Espresso machine", "₹48,000"],
          ["Weekend in Goa", "₹42,000"],
          ["Cookware set", "₹18,500"],
        ].map(([name, price]) => (
          <li
            key={name}
            className="flex items-center justify-between rounded-2xl bg-land-elevated px-4 py-3"
          >
            <span>{name}</span>
            <span className="text-land-muted">{price}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 rounded-2xl border border-dashed border-land-border px-4 py-3 text-sm text-land-muted">
        + Add a wish
      </p>
    </div>
  );
}

function ChatScreen() {
  return (
    <div>
      <ScreenTitle icon={<Link2 className="size-3" />}>Family 💛</ScreenTitle>
      <div className="mt-5 space-y-3 text-sm">
        <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-land-elevated px-3.5 py-2.5">
          What should we get them?? 🤔
        </p>
        <div className="ml-auto w-[88%] rounded-2xl rounded-br-md bg-land-lime p-3 text-land-on-lime">
          <p>Here&apos;s our wishlist 🥹</p>
          <div className="mt-2 rounded-xl bg-land-on-lime/10 p-2.5 text-xs">
            <p className="font-semibold">Riya &amp; Arjun · Wisho</p>
            <p className="opacity-70">12 wishes · tap to contribute</p>
          </div>
        </div>
        <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-land-elevated px-3.5 py-2.5">
          Perfect, chipping in now!
        </p>
      </div>
    </div>
  );
}

function ProgressScreen({ active }: { active: boolean }) {
  return (
    <div>
      <ScreenTitle icon={<Gift className="size-3" />}>Espresso machine</ScreenTitle>
      <p className="mt-4 font-land-serif text-4xl italic">₹48,000</p>
      <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-land-border">
        <span
          className="block h-full rounded-full bg-land-lime transition-[width] duration-[1600ms] ease-out"
          style={{ width: active ? "100%" : "10%" }}
        />
      </div>
      <p className="mt-2 text-xs text-land-muted">
        {active ? "Fully funded · 14 friends" : "Just started"}
      </p>
      <ul className="mt-5 space-y-2 text-sm">
        {[
          ["Kabir", "₹2,500", "Congrats, you two!"],
          ["Anonymous", "₹1,000", ""],
          ["Meera", "₹5,000", "For your first coffee ☕"],
        ].map(([name, amount, note], index) => (
          <li
            key={name}
            className="rounded-2xl bg-land-elevated px-3.5 py-2.5 transition-all duration-700"
            style={{
              transitionDelay: `${index * 200 + 300}ms`,
              opacity: active ? 1 : 0,
              transform: active ? "none" : "translateY(8px)",
            }}
          >
            <span className="flex justify-between">
              <span>{name}</span>
              <span className="font-medium">{amount}</span>
            </span>
            {note ? <span className="text-xs text-land-muted">“{note}”</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

function BankScreen() {
  return (
    <div className="flex h-full flex-col">
      <ScreenTitle icon={<Landmark className="size-3" />}>Settlement</ScreenTitle>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <span className="grid size-20 place-items-center rounded-full bg-land-lime text-land-on-lime">
          <Check className="size-9" />
        </span>
        <p className="mt-6 font-land-serif text-5xl italic">₹48,000</p>
        <p className="mt-2 text-sm text-land-muted">
          Settled to Riya&apos;s bank account
        </p>
        <div className="mt-6 w-full space-y-2 text-left text-xs">
          {[
            ["Platform fee", "₹0"],
            ["Settled by", "Cashfree"],
            ["When", "Next working day"],
          ].map(([label, value]) => (
            <p
              key={label}
              className="flex justify-between rounded-xl bg-land-elevated px-3.5 py-2.5"
            >
              <span className="text-land-muted">{label}</span>
              <span>{value}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

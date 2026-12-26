"use client";

import { Check, Gift, Landmark, Link2 } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

// Scroll storytelling. Laptops: a sticky phone changes as four short chapters scroll
// by. Smaller screens have no room for that, so each chapter carries its own phone.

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
    kicker: "Two working days later",
    title: "It lands in her bank. All of it.",
    body: "Cashfree settles each contribution straight to Riya's account. No platform fee, nothing held in between.",
  },
];

export function StorySection({
  id = "story",
  header,
  className,
}: {
  id?: string;
  /** optional heading shown above the story */
  header?: ReactNode;
  className?: string;
}) {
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
    <section id={id} className={cn("px-4 sm:px-6", className)}>
      {header ? <div className="mx-auto max-w-6xl">{header}</div> : null}
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="hidden lg:sticky lg:top-24 lg:block lg:h-[calc(100vh-8rem)] lg:self-start">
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
              className="grid grid-cols-[minmax(0,1fr)] items-center gap-8 py-10 md:grid-cols-2 lg:flex lg:min-h-[70vh] lg:flex-col lg:items-stretch lg:justify-center lg:py-12"
            >
              <div
                className={cn(
                  "transition-all duration-700",
                  active !== index && "lg:translate-x-2 lg:opacity-30",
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
              <div className="flex justify-center lg:hidden">
                <PhoneFrame>
                  <div className="h-full px-5 pt-12 pb-6">{screenFor(index, true)}</div>
                </PhoneFrame>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Phone mock: one screen per chapter, cross-fading as you scroll. */
function Phone({ active }: { active: number }) {
  return (
    <PhoneFrame>
      {CHAPTERS.map((chapter, index) => (
        <div
          key={chapter.title}
          aria-hidden={active !== index}
          className={cn(
            "absolute inset-0 px-5 pt-12 pb-6 transition-all duration-700 ease-out",
            active === index
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-6 opacity-0",
          )}
        >
          {screenFor(index, active === index)}
        </div>
      ))}
    </PhoneFrame>
  );
}

function screenFor(chapter: number, active: boolean) {
  if (chapter === 0) return <ListScreen />;
  if (chapter === 1) return <ChatScreen />;
  if (chapter === 2) return <ProgressScreen active={active} />;
  return <BankScreen />;
}

function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-[34rem] w-[17.5rem] max-w-full rounded-[3rem] border border-land-border bg-land-surface p-3 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)]">
      <div className="absolute top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-land-bg" />
      <div className="relative h-full overflow-hidden rounded-[2.4rem] bg-land-bg">
        {children}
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
            ["When", "Usually 2 working days"],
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

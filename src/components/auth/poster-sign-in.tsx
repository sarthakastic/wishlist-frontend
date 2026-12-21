import type { CSSProperties, ReactNode } from "react";

import {
  AuthTopBar,
  LimeGoogleButton,
  RotatingWords,
  SignInFinePrint,
} from "@/components/auth/sign-in-parts";
import { LivePreviewCard } from "@/components/auth/live-preview-card";
import { Sticker } from "@/components/landing/hero";

// Sign-in page: lime poster on the left (greeting, then a live wishlist preview),
// the form on a dark panel on the right

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function PosterSignIn({ notice }: { notice: ReactNode }) {
  return (
    <div className="grid min-h-svh lg:h-svh lg:min-h-[40rem] lg:grid-cols-[1.1fr_1fr]">
      <section className="relative isolate flex flex-col overflow-hidden bg-land-lime px-6 py-6 text-land-on-lime sm:px-10 sm:py-8">
        <AuthTopBar onLime />

        {/* Greeting at the top, then the wishlist friends will see */}
        <div className="mt-12 pb-10 sm:mt-16 lg:mt-10 lg:pb-0">
          <div className="relative">
            <h2 className="flex flex-col items-start font-land-sans text-[clamp(3.2rem,6vw,6.2rem)] leading-[0.82] font-semibold tracking-[-0.07em] text-land-on-lime uppercase">
              <span className="l-word block">
                <span style={delay(100)}>Welcome</span>
              </span>
              <span className="l-word block">
                <span style={delay(220)}>back.</span>
              </span>
            </h2>
            <Sticker
              ink
              className="absolute top-1/2 right-0 hidden size-28 -translate-y-1/2 sm:grid sm:size-28"
            />
          </div>
          <p
            className="l-fade-in mt-6 font-land-sans text-[clamp(1.4rem,2.4vw,2rem)] leading-tight font-medium tracking-[-0.03em]"
            style={delay(600)}
          >
            Wishlists for{" "}
            <RotatingWords
              className="font-land-serif font-normal italic"
              words={["weddings.", "birthdays.", "housewarmings.", "baby showers."]}
            />
          </p>
        </div>

        {/* Hidden on small screens so the sign-in button stays near the top. On short
            screens the panel's bottom edge crops the card. */}
        <div className="relative mx-auto mt-12 hidden w-full max-w-md lg:block">
          <LivePreviewCard delayMs={700} />
        </div>
      </section>

      <section className="flex flex-col justify-center px-6 py-16 sm:px-12">
        <div className="mx-auto w-full max-w-sm">
          <p
            className="l-fade-in inline-flex rounded-full bg-land-lime px-3 py-1 text-[0.7rem] font-semibold tracking-[0.18em] text-land-on-lime uppercase"
            style={delay(200)}
          >
            Sign in
          </p>
          <h1
            className="l-fade-in mt-6 font-land-sans text-4xl leading-[1.05] font-medium tracking-[-0.04em] text-land-text sm:text-5xl"
            style={delay(300)}
          >
            Your wishlists are waiting.
          </h1>
          <p
            className="l-fade-in mt-4 leading-relaxed text-land-muted"
            style={delay(400)}
          >
            Make a list for any occasion. Friends can gift a wish whole or chip in
            together.
          </p>

          <div className="l-fade-in mt-10 space-y-5" style={delay(500)}>
            {notice}
            <LimeGoogleButton />
            <SignInFinePrint />
          </div>
        </div>
      </section>
    </div>
  );
}

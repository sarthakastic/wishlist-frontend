import { EyeOff, Landmark } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import {
  AuthTopBar,
  LimeGoogleButton,
  SignInFinePrint,
} from "@/components/auth/sign-in-parts";
import { Mark } from "@/components/landing/sections";
import { cn } from "@/lib/utils";

// Sign-in design 2: one centred card on the grid, gift notifications floating around it

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function ChipsSignIn({ notice }: { notice: ReactNode }) {
  return (
    <div className="relative isolate flex min-h-svh flex-col overflow-hidden px-6 py-6 sm:px-10 sm:py-8">
      <div aria-hidden className="l-grid absolute inset-0 -z-10" />
      <div aria-hidden className="l-grain absolute inset-0 -z-10" />
      <AuthTopBar />

      <div className="flex flex-1 items-center justify-center py-16">
        <div className="relative w-full max-w-md">
          {/* Floating notifications (illustrative) */}
          <Chip className="-top-16 -left-40" style={delay(700)}>
            <span className="grid size-8 place-items-center rounded-full bg-land-lime text-xs font-semibold text-land-on-lime">
              K
            </span>
            <span>
              <span className="block font-medium">Kabir chipped in ₹2,500</span>
              <span className="text-xs text-land-muted">“Congrats, you two!”</span>
            </span>
          </Chip>
          <Chip className="top-1/3 -right-52" style={delay(900)}>
            <EyeOff className="size-4 text-land-accent" />
            Anonymous gift · ₹1,000
          </Chip>
          <Chip className="-bottom-14 -left-28" style={delay(1100)}>
            <Landmark className="size-4 text-land-accent" />
            Settles to their bank · next working day
          </Chip>
          <Chip className="-right-36 -bottom-24" style={delay(1300)}>
            <span className="font-land-serif text-xl italic">100%</span>
            Dyson gifted in full by Meera
          </Chip>

          <div
            className="l-fade-in l-card relative rounded-[2rem] p-8 text-center sm:p-10"
            style={delay(100)}
          >
            <h1 className="font-land-sans text-[clamp(2.4rem,6vw,3.4rem)] leading-[1] font-medium tracking-[-0.05em] text-land-text">
              Sign in and{" "}
              <Mark play delay={700}>
                wish.
              </Mark>
            </h1>
            <p className="mx-auto mt-4 max-w-xs leading-relaxed text-land-muted">
              Lists for every occasion. Gift a wish whole or chip in. It lands in your
              bank.
            </p>
            <div className="mt-8 space-y-5 text-left">
              {notice}
              <LimeGoogleButton />
            </div>
            <SignInFinePrint className="mt-6" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Chip({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className: string;
  style: CSSProperties;
}) {
  return (
    <div
      aria-hidden
      className={cn("l-fade-in absolute hidden xl:block", className)}
      style={style}
    >
      <div
        className="l-float l-card flex items-center gap-3 rounded-2xl px-4 py-3 text-sm whitespace-nowrap"
        style={style}
      >
        {children}
      </div>
    </div>
  );
}

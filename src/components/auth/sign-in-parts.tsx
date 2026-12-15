import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

import { GoogleMark } from "@/components/auth/google-sign-in-button";
import { ThemeToggle } from "@/components/landing/landing-shell";
import { Wordmark } from "@/components/landing/landing-nav";
import { cn } from "@/lib/utils";
import { authService } from "@/services/auth.service";

// Building blocks shared by the acid-lime sign-in designs (/login, /login/2 …)

/**
 * Google OAuth on the backend: a full-page navigation that comes back to /dashboard with
 * the session cookie. `ink` = black pill with lime text, for lime surfaces.
 */
export function LimeGoogleButton({
  ink = false,
  className,
}: {
  ink?: boolean;
  className?: string;
}) {
  return (
    <a
      href={authService.googleLoginUrl()}
      className={cn(
        "l-btn-shine group flex h-14 w-full items-center justify-center gap-3 rounded-full px-6 font-medium transition-transform duration-500 hover:-translate-y-0.5",
        ink ? "bg-land-on-lime text-land-lime" : "bg-land-lime text-land-on-lime",
        className,
      )}
    >
      <GoogleMark />
      Continue with Google
      <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
    </a>
  );
}

/** Wordmark, "Back to home" and the theme toggle. `onLime` recolours it for lime panels. */
export function AuthTopBar({
  onLime = false,
  className,
}: {
  onLime?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4",
        onLime &&
          "[&_a]:text-land-on-lime [&_button]:border-land-on-lime/30 [&_button]:text-land-on-lime [&>a_span:last-child]:bg-land-on-lime",
        className,
      )}
    >
      <Wordmark />
      <div className="flex items-center gap-2">
        <Link
          href="/"
          className="hidden items-center gap-1.5 px-2 text-sm text-land-muted transition-colors hover:text-land-text sm:inline-flex"
        >
          <ArrowLeft className="size-4" />
          Back to home
        </Link>
        <ThemeToggle />
      </div>
    </div>
  );
}

export function SignInFinePrint({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "space-y-1.5 text-center text-xs leading-relaxed text-land-muted",
        className,
      )}
    >
      <p>New here? Signing in with Google creates your account.</p>
      <p>Email and password sign-in is coming soon.</p>
    </div>
  );
}

/** Cycles through words one at a time (CSS only; see .l-rotate-words). Expects 4 words. */
export function RotatingWords({
  words,
  className,
}: {
  words: string[];
  className?: string;
}) {
  return (
    <span className={cn("l-rotate-words", className)}>
      <span>
        {[...words, words[0]].map((word, index) => (
          <span key={`${word}-${index}`} aria-hidden={index > 0 || undefined}>
            {word}
          </span>
        ))}
      </span>
    </span>
  );
}

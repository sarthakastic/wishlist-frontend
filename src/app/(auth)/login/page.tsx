import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";

import { GoogleSignInButton } from "@/components/auth/google-sign-in-button";
import { LoginNotice } from "@/components/auth/login-notice";
import { BrandLogo } from "@/components/common/brand-logo";
import { images } from "@/lib/images";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[1.05fr_1fr]">
      <section className="relative hidden overflow-hidden lg:block">
        <Image
          src={images.rings}
          alt="Gold wedding rings resting on a bouquet of blush roses"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-plum/80 via-plum/20 to-transparent" />
        <blockquote className="absolute inset-x-12 bottom-14 text-ivory">
          <p className="font-heading text-4xl leading-tight font-medium text-balance">
            &ldquo;Give what they truly wish for.&rdquo;
          </p>
          <footer className="mt-4 text-sm tracking-[0.2em] text-gold uppercase">
            Wisho · Wish fulfilment
          </footer>
        </blockquote>
      </section>

      <section className="flex flex-col px-6 py-10 sm:px-12">
        <BrandLogo />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-8 py-12">
          <div className="animate-rise space-y-3">
            <p className="eyebrow">Welcome</p>
            <h1 className="text-4xl leading-tight font-medium">Sign in to Wisho</h1>
            <p className="leading-relaxed text-muted-foreground">
              Create wishlists for life&apos;s special moments and let the people who love
              you make them come true.
            </p>
          </div>

          <Suspense fallback={null}>
            <LoginNotice searchParams={searchParams} />
          </Suspense>

          <div className="space-y-4">
            <GoogleSignInButton />
            <p className="text-center text-xs leading-relaxed text-muted-foreground">
              Wisho currently uses Google for secure sign-in. Email and password sign-in
              is coming soon.
            </p>
          </div>
        </div>
        <p className="text-center text-xs text-muted-foreground">
          New here? Signing in with Google creates your account.
        </p>
      </section>
    </div>
  );
}

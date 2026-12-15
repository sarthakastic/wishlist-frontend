import type { Metadata } from "next";
import { Suspense } from "react";

import { LoginNotice } from "@/components/auth/login-notice";
import { ChipsSignIn } from "@/components/auth/variants/chips";

// Sign-in design candidate 2 (Floating chips); not indexed while a design is being chosen
export const metadata: Metadata = {
  title: "Sign in · Design 2",
  robots: { index: false },
};

export default function LoginPage({ searchParams }: PageProps<"/login/2">) {
  return (
    <ChipsSignIn
      notice={
        <Suspense fallback={null}>
          <LoginNotice searchParams={searchParams} />
        </Suspense>
      }
    />
  );
}

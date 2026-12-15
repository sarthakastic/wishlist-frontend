import type { Metadata } from "next";
import { Suspense } from "react";

import { LoginNotice } from "@/components/auth/login-notice";
import { PassSignIn } from "@/components/auth/variants/pass";

// Sign-in design candidate 4 (Gift pass); not indexed while a design is being chosen
export const metadata: Metadata = {
  title: "Sign in · Design 4",
  robots: { index: false },
};

export default function LoginPage({ searchParams }: PageProps<"/login/4">) {
  return (
    <PassSignIn
      notice={
        <Suspense fallback={null}>
          <LoginNotice searchParams={searchParams} />
        </Suspense>
      }
    />
  );
}

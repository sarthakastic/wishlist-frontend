import type { Metadata } from "next";
import { Suspense } from "react";

import { LoginNotice } from "@/components/auth/login-notice";
import { PosterSignIn } from "@/components/auth/variants/poster";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <PosterSignIn
      notice={
        <Suspense fallback={null}>
          <LoginNotice searchParams={searchParams} />
        </Suspense>
      }
    />
  );
}

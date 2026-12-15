import type { Metadata } from "next";
import { Suspense } from "react";

import { LoginNotice } from "@/components/auth/login-notice";
import { PreviewSignIn } from "@/components/auth/variants/preview";

// Sign-in design candidate 3 (Live preview); not indexed while a design is being chosen
export const metadata: Metadata = {
  title: "Sign in · Design 3",
  robots: { index: false },
};

export default function LoginPage({ searchParams }: PageProps<"/login/3">) {
  return (
    <PreviewSignIn
      notice={
        <Suspense fallback={null}>
          <LoginNotice searchParams={searchParams} />
        </Suspense>
      }
    />
  );
}

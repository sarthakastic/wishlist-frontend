import Link from "next/link";

import { BrandLogo } from "@/components/common/brand-logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 px-6 text-center">
      <BrandLogo />
      <p className="eyebrow">Page not found</p>
      <h1 className="text-4xl font-medium">
        This page isn&apos;t on anyone&apos;s wishlist
      </h1>
      <Button asChild>
        <Link href="/dashboard">Back to home</Link>
      </Button>
    </main>
  );
}

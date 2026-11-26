"use client";

import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";

type Render = (pathname: string | null) => ReactNode;

function PathnameReader({ children }: { children: Render }) {
  return children(usePathname());
}

/**
 * With Cache Components, the pathname of a dynamic route is runtime data, so
 * reading it must sit in Suspense. The fallback renders with `null` (no
 * active state), then the real pathname streams in.
 */
export function WithPathname({ children }: { children: Render }) {
  return (
    <Suspense fallback={children(null)}>
      <PathnameReader>{children}</PathnameReader>
    </Suspense>
  );
}

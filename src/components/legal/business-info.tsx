import type { ReactNode } from "react";

import { BUSINESS } from "@/lib/business";
import { cn } from "@/lib/utils";

const LINK = "l-underline pb-0.5 break-words";

const ROWS: [label: string, value: ReactNode][] = [
  ["Business name", BUSINESS.name],
  ["Legal name", BUSINESS.legalName],
  [
    "Contact email",
    <a key="email" href={`mailto:${BUSINESS.email}`} className={LINK}>
      {BUSINESS.email}
    </a>,
  ],
  [
    "Contact number",
    <a key="phone" href={BUSINESS.phoneHref} className={LINK}>
      {BUSINESS.phone}
    </a>,
  ],
];

/** Legal name and contact details as a labelled list. */
export function BusinessInfo({ className }: { className?: string }) {
  return (
    <dl className={cn("grid gap-x-8 gap-y-5 sm:grid-cols-2", className)}>
      {ROWS.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <dt className="text-land-muted">{label}</dt>
          <dd className="mt-1 font-medium text-land-text">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

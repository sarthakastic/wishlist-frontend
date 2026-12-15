import type { ReactNode } from "react";

/** Heading and readable column shared by the contact and policy pages. */
export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="px-4 pt-32 pb-24 sm:px-6 sm:pt-40">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <h1 className="font-land-sans text-[clamp(2.4rem,6vw,4.2rem)] leading-[1.02] font-medium tracking-[-0.045em] text-balance text-land-text">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-land-muted">{intro}</p>
          {children}
        </div>
      </div>
    </main>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-10 border-t border-land-border pt-8">
      <h2 className="font-land-sans text-2xl font-medium tracking-tight text-land-text">
        {title}
      </h2>
      <div className="mt-4 space-y-4 leading-relaxed text-land-muted [&_a]:text-land-text [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

/** A detail the business still has to decide. Replace each one before relying on the policy. */
export function ToConfirm({ children }: { children: ReactNode }) {
  return (
    <span className="rounded border border-dashed border-land-accent px-1.5 py-0.5 text-land-text">
      [To be confirmed: {children}]
    </span>
  );
}

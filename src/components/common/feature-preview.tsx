import { Check } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

import { ComingSoonBadge } from "@/components/common/coming-soon";

/**
 * Page for a feature the backend doesn't support yet: explains what it will
 * do, without fake data. See docs/api-integration.md §4.
 */
export function FeaturePreview({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  features,
  footer,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
  footer?: ReactNode;
}) {
  return (
    <div className="animate-rise overflow-hidden rounded-3xl bg-card shadow-soft ring-1 ring-border">
      <div className="grid lg:grid-cols-[1.1fr_1fr]">
        <div className="relative min-h-64 lg:min-h-[520px]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-plum/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-plum/10" />
        </div>
        <div className="flex flex-col justify-center gap-7 p-8 sm:p-12">
          <div className="flex items-center gap-3">
            <p className="eyebrow">{eyebrow}</p>
            <ComingSoonBadge />
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl leading-tight font-medium sm:text-4xl">{title}</h1>
            <p className="leading-relaxed text-muted-foreground">{description}</p>
          </div>
          <ul className="space-y-3">
            {features.map((feature) => (
              <li key={feature} className="flex gap-3 text-sm text-plum">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sand text-burgundy">
                  <Check className="size-3" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
          {footer}
        </div>
      </div>
    </div>
  );
}

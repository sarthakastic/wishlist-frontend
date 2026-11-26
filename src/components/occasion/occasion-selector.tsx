"use client";

import { Check } from "lucide-react";
import Image from "next/image";

import { OCCASIONS, type OccasionType } from "@/lib/occasions";
import { cn } from "@/lib/utils";

export function OccasionSelector({
  value,
  onChange,
}: {
  value: OccasionType | undefined;
  onChange: (value: OccasionType) => void;
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Occasion"
      className="grid grid-cols-2 gap-4 md:grid-cols-4"
    >
      {OCCASIONS.map((occasion) => {
        const selected = occasion.type === value;
        return (
          <button
            key={occasion.type}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(occasion.type)}
            className={cn(
              "group relative overflow-hidden rounded-2xl text-left shadow-soft ring-1 transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring/60",
              selected ? "ring-2 ring-burgundy" : "ring-border hover:shadow-lift",
            )}
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={occasion.image}
                alt=""
                fill
                sizes="(min-width: 768px) 22vw, 45vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/75 via-plum/15 to-transparent" />
              {selected ? (
                <span className="absolute top-3 right-3 grid size-7 place-items-center rounded-full bg-burgundy text-ivory shadow-soft">
                  <Check className="size-4" />
                </span>
              ) : null}
              <div className="absolute inset-x-4 bottom-3 text-ivory">
                <occasion.icon className="mb-1.5 size-4 text-gold" strokeWidth={1.6} />
                <p className="font-heading text-lg leading-tight">{occasion.label}</p>
              </div>
            </div>
            <p className="bg-white px-4 py-3 text-xs leading-snug text-muted-foreground">
              {occasion.tagline}
            </p>
          </button>
        );
      })}
    </div>
  );
}

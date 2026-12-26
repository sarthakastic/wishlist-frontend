"use client";

import { Check } from "lucide-react";

import { artForOccasion, LineArt } from "@/components/wishlist/wishlist-art";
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
      className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4"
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
              "group relative flex flex-col overflow-hidden rounded-2xl text-left shadow-soft ring-1 transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring/60",
              selected ? "ring-2 ring-primary" : "ring-border hover:shadow-lift",
            )}
          >
            <div className="relative aspect-[4/3] w-full">
              <LineArt
                kind={artForOccasion(occasion.type)}
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]"
              />
              {selected ? (
                <span className="absolute top-3 right-3 grid size-7 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft">
                  <Check className="size-4" />
                </span>
              ) : null}
            </div>
            <div className="w-full flex-1 bg-card px-3 py-3 lg:px-4">
              <p className="flex items-center gap-1.5 text-sm font-medium lg:gap-2 lg:text-base">
                <occasion.icon
                  className="size-4 shrink-0 text-gold max-[359px]:hidden"
                  strokeWidth={1.6}
                />
                {occasion.label}
              </p>
              <p className="mt-1 text-xs leading-snug text-muted-foreground">
                {occasion.tagline}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

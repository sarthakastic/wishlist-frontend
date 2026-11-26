"use client";

import { Globe, Lock } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Visibility } from "@/types/domain/wishlist";

const OPTIONS: {
  value: Visibility;
  label: string;
  description: string;
  icon: typeof Globe;
}[] = [
  {
    value: "private",
    label: "Private",
    description: "Only you and the collaborators you invite",
    icon: Lock,
  },
  {
    value: "public",
    label: "Public",
    description: "Any signed-in Wisho member with the link",
    icon: Globe,
  },
];

export function VisibilityPicker({
  value,
  onChange,
}: {
  value: Visibility;
  onChange: (value: Visibility) => void;
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 text-[0.82rem] font-medium text-plum">
        Who can see it
      </legend>
      <div role="radiogroup" className="grid gap-3 sm:grid-cols-2">
        {OPTIONS.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.value)}
              className={cn(
                "flex items-start gap-3 rounded-xl border bg-white p-4 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                selected
                  ? "border-burgundy ring-1 ring-burgundy"
                  : "border-border hover:border-gold",
              )}
            >
              <option.icon
                className={cn(
                  "mt-0.5 size-4",
                  selected ? "text-burgundy" : "text-muted-foreground",
                )}
              />
              <span>
                <span className="block text-sm font-medium text-plum">
                  {option.label}
                </span>
                <span className="block text-xs text-muted-foreground">
                  {option.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

import { Check } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { OccasionType } from "@/lib/occasions";
import {
  WISHLIST_ICONS,
  type WishlistIcon,
  type WishlistSummary,
} from "@/types/domain/wishlist";

// Fine-line, tattoo-style illustrations in the theme's colours: strokes use the
// text colour, a few details use the lime accent. They replace cover photos.

export type ArtKind = WishlistIcon;

const LABELS: Record<ArtKind, string> = {
  gift: "Gift",
  rings: "Rings",
  cake: "Cake",
  glasses: "Toast",
  house: "Home",
  balloons: "Balloons",
  cap: "Graduation",
  tree: "Festive tree",
};

/** A four-point sparkle */
function Spark({
  x,
  y,
  r = 5,
  accent = false,
}: {
  x: number;
  y: number;
  r?: number;
  accent?: boolean;
}) {
  const k = r * 0.28;
  return (
    <path
      className={accent ? "text-land-accent" : undefined}
      d={`M${x} ${y - r}C${x} ${y - k} ${x + k} ${y} ${x + r} ${y}C${x + k} ${y} ${x} ${y + k} ${x} ${y + r}C${x} ${y + k} ${x - k} ${y} ${x - r} ${y}C${x - k} ${y} ${x} ${y - k} ${x} ${y - r}Z`}
    />
  );
}

function Dots({ points }: { points: [number, number][] }) {
  return (
    <g fill="currentColor" stroke="none">
      {points.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={1.1} />
      ))}
    </g>
  );
}

function Accent({ children }: { children: ReactNode }) {
  return <g className="text-land-accent">{children}</g>;
}

const ART: Record<ArtKind, ReactNode> = {
  gift: (
    <>
      <path d="M68 70h64v42a3 3 0 0 1-3 3H71a3 3 0 0 1-3-3z" />
      <rect x="62" y="58" width="76" height="12" rx="2" />
      <path d="M68 90h64" strokeDasharray="1 5" />
      <Accent>
        <path d="M100 58v57" />
        <path d="M100 58c-4-12-22-20-27-11-4 7 9 11 27 11z" />
        <path d="M100 58c4-12 22-20 27-11 4 7-9 11-27 11z" />
        <path d="M100 58l-9 9M100 58l9 9" />
      </Accent>
      <Spark x={48} y={44} r={6} accent />
      <Spark x={152} y={38} r={4} />
      <Spark x={160} y={96} r={5} />
      <Spark x={42} y={98} r={3} />
      <Dots
        points={[
          [62, 30],
          [140, 24],
          [172, 70],
          [32, 70],
          [118, 34],
        ]}
      />
    </>
  ),
  rings: (
    <>
      <circle cx="86" cy="88" r="24" />
      <circle cx="86" cy="88" r="20" strokeOpacity={0.45} />
      <Accent>
        <circle cx="114" cy="88" r="24" />
        <circle cx="114" cy="88" r="20" strokeOpacity={0.45} />
      </Accent>
      <path d="M78 58l8-9 8 9-8 8z" />
      <path d="M78 58h16M82 58l4-9 4 9 -4 8" />
      <path d="M142 122c10-6 18-16 22-28" />
      <path d="M152 114c-6-2-8-8-6-12 4 2 7 7 6 12z" />
      <path d="M160 102c-6-1-9-6-8-11 5 2 8 6 8 11z" />
      <path d="M158 114c5 1 9-2 11-6-5-1-9 2-11 6z" />
      <Spark x={70} y={40} r={4} accent />
      <Spark x={104} y={44} r={3} />
      <Spark x={44} y={70} r={5} />
      <Dots
        points={[
          [56, 112],
          [132, 50],
          [150, 64],
          [40, 44],
        ]}
      />
    </>
  ),
  cake: (
    <>
      <path d="M50 116h100" />
      <rect x="62" y="92" width="76" height="24" rx="2" />
      <rect x="74" y="70" width="52" height="22" rx="2" />
      <path d="M66 104h68" strokeDasharray="1 5" />
      <rect x="97" y="54" width="6" height="16" rx="1" />
      <Accent>
        <path d="M74 76q5 7 10 0t10 0t10 0t10 0t10 0t2 0" />
        <path d="M100 51c-4-4-3-9 0-13 3 4 4 9 0 13z" />
      </Accent>
      <Spark x={80} y={44} r={4} />
      <Spark x={126} y={40} r={5} accent />
      <Spark x={152} y={78} r={3} />
      <Spark x={46} y={84} r={4} />
      <Dots
        points={[
          [60, 54],
          [142, 58],
          [36, 108],
          [164, 106],
        ]}
      />
    </>
  ),
  glasses: (
    <>
      <g transform="rotate(-14 84 110)">
        <path d="M74 40h20l-2 34a8 8 0 0 1-16 0z" />
        <path d="M84 82v26M74 110h20" />
        <Accent>
          <path d="M76 52h16" />
        </Accent>
      </g>
      <g transform="rotate(14 116 110)">
        <path d="M106 40h20l-2 34a8 8 0 0 1-16 0z" />
        <path d="M116 82v26M106 110h20" />
        <Accent>
          <path d="M108 52h16" />
        </Accent>
      </g>
      <Accent>
        <circle cx="86" cy="64" r="1.4" />
        <circle cx="90" cy="58" r="1" />
        <circle cx="112" cy="62" r="1.4" />
        <circle cx="116" cy="68" r="1" />
        <path d="M100 20v-6M89 24l-4-4M111 24l4-4" />
      </Accent>
      <Spark x={100} y={32} r={5} />
      <Spark x={52} y={52} r={4} />
      <Spark x={150} y={46} r={5} accent />
      <Dots
        points={[
          [60, 96],
          [142, 92],
          [44, 76],
          [160, 74],
        ]}
      />
    </>
  ),
  house: (
    <>
      <path d="M58 74l42-30 42 30" />
      <path d="M68 67v47h64V67" />
      <path d="M92 114V96a8 8 0 0 1 16 0v18" />
      <rect x="74" y="78" width="12" height="12" rx="1" />
      <path d="M80 78v12M74 84h12" />
      <path d="M122 59V46h8v19" />
      <path d="M46 114h108" />
      <path d="M146 114l2-9h8l2 9" />
      <path d="M152 105c-4-6-2-12 0-14 2 2 4 8 0 14zM152 105c-6-3-8-8-7-11 3 0 7 5 7 11zM152 105c6-3 8-8 7-11-3 0-7 5-7 11z" />
      <Accent>
        <path d="M116 90c-6-4-8-7-8-9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 2-2 5-8 9z" />
        <path d="M126 40c-6-4 4-8-2-12s4-8-2-12" />
      </Accent>
      <Spark x={52} y={42} r={4} accent />
      <Spark x={162} y={52} r={3} />
      <Spark x={86} y={30} r={3} />
      <Dots
        points={[
          [40, 66],
          [150, 30],
          [64, 52],
        ]}
      />
    </>
  ),
  balloons: (
    <>
      <ellipse cx="84" cy="56" rx="16" ry="20" />
      <path d="M84 76l-3 4h6z" />
      <ellipse cx="104" cy="82" rx="13" ry="16" />
      <path d="M104 98l-2.5 3.5h5z" />
      <path d="M84 80c0 14 10 22 14 34M112 72c0 16-8 26-14 42M104 101.5c0 6-4 9-6 12.5" />
      <path d="M76 46c1-5 4-8 8-9" strokeOpacity={0.55} />
      <Accent>
        <ellipse cx="112" cy="48" rx="16" ry="20" />
        <path d="M112 68l-3 4h6z" />
        <path d="M98 114c-6-2-10 2-8 6 4 0 6-3 8-6zM98 114c6-2 10 2 8 6-4 0-6-3-8-6z" />
      </Accent>
      <path d="M104 38c1-5 4-8 8-9" strokeOpacity={0.55} />
      <Spark x={56} y={36} r={5} />
      <Spark x={146} y={34} r={4} accent />
      <Spark x={142} y={92} r={3} />
      <Spark x={58} y={96} r={4} />
      <Dots
        points={[
          [40, 60],
          [160, 62],
          [130, 112],
          [70, 118],
        ]}
      />
    </>
  ),
  cap: (
    <>
      <path d="M100 40l50 18-50 18-50-18z" />
      <path d="M70 66v16c0 8 14 14 30 14s30-6 30-14V66" />
      <path d="M44 106h44a4 4 0 0 1 0 8H44a4 4 0 0 1 0-8z" />
      <Accent>
        <path d="M100 58l28 6v24" />
        <path d="M125 88h6l2 10h-10z" />
        <path d="M66 106v8" />
      </Accent>
      <Spark x={52} y={36} r={4} accent />
      <Spark x={156} y={40} r={5} />
      <Spark x={150} y={100} r={3} />
      <Dots
        points={[
          [36, 70],
          [166, 72],
          [118, 28],
          [112, 118],
        ]}
      />
    </>
  ),
  tree: (
    <>
      <path d="M100 42L80 70h12l-18 22h14l-20 22h64l-20-22h14l-18-22h12z" />
      <path d="M94 114v8h12v-8" />
      <path d="M84 76c10 6 24 6 34 0M78 100c14 8 30 8 44 0" strokeDasharray="1 4" />
      <rect x="54" y="106" width="16" height="16" rx="1" />
      <path d="M62 106v16" />
      <Accent>
        <Spark x={100} y={32} r={7} />
        <circle cx="94" cy="62" r="2.5" />
        <circle cx="110" cy="84" r="2.5" />
        <circle cx="88" cy="96" r="2.5" />
        <circle cx="116" cy="106" r="2.5" />
        <path d="M62 106c-3-4-7-4-6-1 1 2 4 2 6 1zM62 106c3-4 7-4 6-1-1 2-4 2-6 1z" />
      </Accent>
      <Spark x={52} y={50} r={4} />
      <Spark x={150} y={44} r={5} />
      <Spark x={150} y={100} r={3} />
      <Dots
        points={[
          [40, 80],
          [162, 76],
          [128, 30],
          [72, 32],
        ]}
      />
    </>
  ),
};

const ROTATION: ArtKind[] = [
  "gift",
  "rings",
  "balloons",
  "cake",
  "house",
  "glasses",
  "cap",
  "tree",
];

const BY_OCCASION: Record<OccasionType, ArtKind> = {
  wedding: "rings",
  birthday: "cake",
  anniversary: "glasses",
  housewarming: "house",
  "baby-shower": "balloons",
  graduation: "cap",
  "secret-santa": "tree",
  custom: "gift",
};

/** The wishlist's chosen icon, or a stable default picked by id */
export function artForWishlist(wishlist: Pick<WishlistSummary, "id" | "icon">): ArtKind {
  return wishlist.icon ?? ROTATION[wishlist.id % ROTATION.length];
}

export function artForOccasion(type: OccasionType): ArtKind {
  return BY_OCCASION[type];
}

export function LineArt({ kind, className }: { kind: ArtKind; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden bg-land-elevated", className)}>
      <div aria-hidden className="l-grid absolute inset-0" />
      <svg
        viewBox="0 0 200 140"
        aria-hidden
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        // Strokes stay fine-line however large the drawing is
        className="relative size-full text-land-text [&_*]:[vector-effect:non-scaling-stroke]"
      >
        {ART[kind]}
      </svg>
    </div>
  );
}

/** Choose a wishlist's icon from the line-art set */
export function IconPicker({
  value,
  onChange,
  className,
}: {
  value: ArtKind;
  onChange: (icon: ArtKind) => void;
  className?: string;
}) {
  return (
    <fieldset className={className}>
      <legend className="mb-3 text-sm font-medium">Icon</legend>
      <div
        role="radiogroup"
        aria-label="Icon"
        className="grid grid-cols-4 gap-2 sm:gap-3"
      >
        {WISHLIST_ICONS.map((icon) => {
          const selected = icon === value;
          return (
            <button
              key={icon}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={LABELS[icon]}
              title={LABELS[icon]}
              onClick={() => onChange(icon)}
              className={cn(
                "relative overflow-hidden rounded-2xl ring-1 transition-shadow outline-none focus-visible:ring-2 focus-visible:ring-land-lime",
                selected
                  ? "ring-2 ring-land-lime"
                  : "ring-land-border hover:ring-land-text",
              )}
            >
              <LineArt kind={icon} className="aspect-square" />
              {selected ? (
                <span className="absolute top-1.5 right-1.5 grid size-5 place-items-center rounded-full bg-land-lime text-land-on-lime">
                  <Check className="size-3" />
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

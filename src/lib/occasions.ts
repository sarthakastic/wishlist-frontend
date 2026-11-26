import {
  Baby,
  Cake,
  Gem,
  Gift,
  GraduationCap,
  HeartHandshake,
  House,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { images } from "@/lib/images";

/**
 * Occasion types offered in the create flow. Frontend-only for now: the
 * backend does not store an occasion type (docs/api-integration.md §4).
 */
export type OccasionType =
  | "wedding"
  | "birthday"
  | "anniversary"
  | "housewarming"
  | "baby-shower"
  | "graduation"
  | "secret-santa"
  | "custom";

export interface Occasion {
  type: OccasionType;
  label: string;
  tagline: string;
  icon: LucideIcon;
  image: string;
  /** Example wishes shown as placeholders when adding wishes */
  wishIdeas: string[];
}

export const OCCASIONS: Occasion[] = [
  {
    type: "wedding",
    label: "Wedding",
    tagline: "A registry for the life you're building together",
    icon: Gem,
    image: images.wedding,
    wishIdeas: ["Espresso machine", "Honeymoon fund", "Dinnerware for twelve"],
  },
  {
    type: "birthday",
    label: "Birthday",
    tagline: "Celebrate another beautiful year",
    icon: Cake,
    image: images.birthday,
    wishIdeas: ["Hardcover book set", "Spa day", "Noise-cancelling headphones"],
  },
  {
    type: "anniversary",
    label: "Anniversary",
    tagline: "Honour the years shared",
    icon: HeartHandshake,
    image: images.anniversary,
    wishIdeas: ["Weekend getaway", "Tasting menu dinner", "Framed portrait"],
  },
  {
    type: "housewarming",
    label: "Housewarming",
    tagline: "Make a new house feel like home",
    icon: House,
    image: images.housewarming,
    wishIdeas: ["Linen bedding", "Indoor plants", "Cast-iron cookware"],
  },
  {
    type: "baby-shower",
    label: "Baby Shower",
    tagline: "Welcome the newest arrival",
    icon: Baby,
    image: images.babyShower,
    wishIdeas: ["Pram", "Organic cotton set", "Nursery rocking chair"],
  },
  {
    type: "graduation",
    label: "Graduation",
    tagline: "Mark a milestone, fund what's next",
    icon: GraduationCap,
    image: images.graduation,
    wishIdeas: ["Laptop", "Leather briefcase", "Travel fund"],
  },
  {
    type: "secret-santa",
    label: "Secret Santa",
    tagline: "A festive exchange with your circle",
    icon: Gift,
    image: images.secretSanta,
    wishIdeas: ["Scented candle", "Board game", "Cashmere scarf"],
  },
  {
    type: "custom",
    label: "Custom",
    tagline: "Any moment worth celebrating",
    icon: Sparkles,
    image: images.giftRibbon,
    wishIdeas: ["Something special", "An experience", "A shared fund"],
  },
];

export function getOccasion(type: OccasionType) {
  return OCCASIONS.find((o) => o.type === type) ?? OCCASIONS[OCCASIONS.length - 1];
}

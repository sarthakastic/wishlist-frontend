import { z } from "zod";

import {
  visibilitySchema,
  wishlistIconSchema,
  wishlistTitleSchema,
  wishSchema,
} from "@/lib/validation/wishlist";

export const OCCASION_TYPES = [
  "wedding",
  "birthday",
  "anniversary",
  "housewarming",
  "baby-shower",
  "graduation",
  "secret-santa",
  "custom",
] as const;

export const createWishlistSchema = z.object({
  // Frontend-only until the backend stores an occasion type
  occasion: z.enum(OCCASION_TYPES, { error: "Choose an occasion" }),
  title: wishlistTitleSchema,
  visibility: visibilitySchema,
  /** null until picked: the occasion's drawing is used */
  icon: wishlistIconSchema,
  wishes: z.array(wishSchema).max(50, "Add up to 50 wishes at a time"),
  collaborators: z
    .array(
      z.object({
        email: z
          .string()
          .trim()
          .toLowerCase()
          .pipe(z.email("Enter a valid email address")),
      }),
    )
    .max(20),
});

export type CreateWishlistValues = z.infer<typeof createWishlistSchema>;

/** Fields validated before leaving each step */
export const STEP_FIELDS = [
  ["occasion"],
  ["title"],
  ["visibility", "wishes", "collaborators"],
  [],
] as const satisfies readonly (readonly (keyof CreateWishlistValues)[])[];

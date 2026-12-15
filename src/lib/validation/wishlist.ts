import { z } from "zod";

import { WISHLIST_ICONS } from "@/types/domain/wishlist";

// Limits mirror the backend's Pydantic schemas so errors surface before submit

export const wishlistTitleSchema = z
  .string()
  .trim()
  .min(2, "Give your wishlist a name of at least 2 characters")
  .max(255, "Keep the name under 255 characters");

export const visibilitySchema = z.enum(["public", "private"]);

/** null: no icon chosen, a default is shown */
export const wishlistIconSchema = z.enum(WISHLIST_ICONS).nullable();

export const wishlistDetailsSchema = z.object({
  title: wishlistTitleSchema,
  visibility: visibilitySchema,
  icon: wishlistIconSchema,
});
export type WishlistDetailsValues = z.infer<typeof wishlistDetailsSchema>;

const MAX_AMOUNT = 9_999_999_999.99; // Numeric(12, 2)

/** Amounts are typed as text, then validated and converted with `parseAmount`. */
export const amountSchema = z
  .string()
  .trim()
  .min(1, "Enter an amount")
  .refine((v) => /^\d+(\.\d{1,2})?$/.test(v), "Use a number with up to 2 decimals")
  .refine((v) => Number(v) <= MAX_AMOUNT, "That amount is too large");

export function parseAmount(value: string) {
  return Number(value.trim());
}

export const optionalUrlSchema = z
  .string()
  .trim()
  .max(2048, "That link is too long")
  .refine((v) => {
    if (!v) return true;
    try {
      const url = new URL(v);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  }, "Enter a full link starting with https://");

export const wishSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Name your wish")
    .max(255, "Keep it under 255 characters"),
  amount: amountSchema,
  url: optionalUrlSchema,
});
export type WishValues = z.infer<typeof wishSchema>;

export const wishWithStatusSchema = wishSchema.extend({
  status: z.enum(["pending", "finished"]),
});
export type WishWithStatusValues = z.infer<typeof wishWithStatusSchema>;

export const collaboratorSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address")),
  role: z.enum(["editor", "viewer"]),
});
export type CollaboratorValues = z.infer<typeof collaboratorSchema>;

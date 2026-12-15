import { z } from "zod";

import { amountSchema } from "@/lib/validation/wishlist";

// Patterns mirror the backend's Pydantic schemas so errors surface before submit

export const phoneSchema = z
  .string()
  .trim()
  .regex(/^[6-9]\d{9}$/, "Enter a 10-digit Indian mobile number");

export function contributionSchema(remaining: number) {
  return z.object({
    amount: amountSchema
      .refine((v) => Number(v) >= 1, "The minimum is ₹1")
      .refine((v) => Number(v) <= remaining, "That's more than this wish still needs"),
    phone: phoneSchema,
    message: z.string().trim().max(280, "Keep your message under 280 characters"),
    isAnonymous: z.boolean(),
  });
}
export type ContributionValues = z.infer<ReturnType<typeof contributionSchema>>;

export const receivingAccountSchema = z
  .object({
    accountHolder: z
      .string()
      .trim()
      .min(2, "Enter the name on your bank account")
      .max(100, "Keep it under 100 characters")
      .regex(/^[A-Za-z][A-Za-z ]*$/, "Use letters and spaces only"),
    phone: phoneSchema,
    pan: z
      .string()
      .trim()
      .toUpperCase()
      .regex(/^[A-Z]{5}\d{4}[A-Z]$/, "Enter a valid PAN, e.g. ABCDE1234F"),
    method: z.enum(["bank", "upi"]),
    bankAccountNumber: z.string().trim(),
    bankIfsc: z.string().trim().toUpperCase(),
    vpa: z.string().trim().toLowerCase(),
  })
  .superRefine((values, ctx) => {
    if (values.method === "bank") {
      if (!/^[0-9A-Za-z]{9,18}$/.test(values.bankAccountNumber)) {
        ctx.addIssue({
          code: "custom",
          path: ["bankAccountNumber"],
          message: "Enter a valid account number (9–18 characters)",
        });
      }
      if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(values.bankIfsc)) {
        ctx.addIssue({
          code: "custom",
          path: ["bankIfsc"],
          message: "Enter a valid IFSC, e.g. HDFC0001234",
        });
      }
    } else if (!/^[a-z0-9._-]{2,}@[a-z0-9.]{2,}$/.test(values.vpa)) {
      ctx.addIssue({ code: "custom", path: ["vpa"], message: "Enter a valid UPI ID" });
    }
  });
export type ReceivingAccountValues = z.infer<typeof receivingAccountSchema>;

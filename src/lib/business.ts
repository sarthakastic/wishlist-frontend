/** Public business details, shown in the footer and on the contact and policy pages. */
export const BUSINESS = {
  name: "Wisho",
  legalName: "Sarthak Gupta",
  email: "iamsg26@gmail.com",
  phone: "9695781461",
  /** With the country code, so the link also works from outside India */
  phoneHref: "tel:+919695781461",
} as const;

/** Must also be listed as public pages in proxy.ts. */
export const LEGAL_LINKS = [
  { href: "/contact", label: "Contact us" },
  { href: "/terms", label: "Terms and Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/refund-policy", label: "Refund and Cancellation Policy" },
] as const;

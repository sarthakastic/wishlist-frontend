import type { Metadata } from "next";

import { BusinessInfo } from "@/components/legal/business-info";
import { LegalPage, LegalSection } from "@/components/legal/legal-page";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What information Wisho collects, how it is used and who it is shared with.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`What ${BUSINESS.name}, operated by ${BUSINESS.legalName}, collects about you, why, and who sees it.`}
    >
      <LegalSection title="What we collect">
        <ul>
          <li>
            <strong>Account:</strong> your name, email address, profile picture and Google
            account ID, received from Google when you sign in.
          </li>
          <li>
            <strong>Wishlists:</strong> the wishlists and wishes you create, and the
            people you share them with.
          </li>
          <li>
            <strong>Invites:</strong> the email address of anyone you invite to a
            wishlist, even if they don&apos;t have an account.
          </li>
          <li>
            <strong>Contributions:</strong> the wish, amount, date, payment status,
            payment references and any message you add.
          </li>
          <li>
            <strong>Phone number:</strong> asked for when you contribute or set up
            receiving contributions, and passed to Cashfree. We keep only a masked version
            in payment records.
          </li>
          <li>
            <strong>Receiving account:</strong> the account holder&apos;s name, IFSC, and
            only the last four digits of the bank account number and PAN, or a masked UPI
            ID. The full details go to Cashfree for verification and settlement.
          </li>
        </ul>
        <p>
          You enter card, UPI and netbanking details in Cashfree&apos;s checkout. Wisho
          does not see or store your full card details.
        </p>
      </LegalSection>

      <LegalSection title="How we use it">
        <p>
          To sign you in, show and share your wishlists, process and track contributions,
          settle money to wishers, and answer your questions.
        </p>
        <p>To email people who are invited to a wishlist.</p>
      </LegalSection>

      <LegalSection title="Who can see it">
        <ul>
          <li>
            <strong>Other users:</strong> private wishlists are visible to the people you
            add. Public wishlists are visible to other Wisho users.
          </li>
          <li>
            <strong>Wishers and contributors:</strong> your name and message appear with
            your contribution. If you choose to hide your name, other users, including the
            wisher, don&apos;t see it.
          </li>
          <li>
            <strong>Google</strong> handles sign-in, and{" "}
            <strong>Cashfree Payments</strong> handles payments, account verification and
            settlement. Each has its own privacy policy. Google also delivers the emails
            Wisho sends, through Gmail.
          </li>
          <li>
            <strong>Hosting and other providers:</strong> Vercel hosts the website and
            app, and Neon hosts the database where your account, wishlists and
            contribution records are stored.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Cookies and browser storage">
        <p>
          Wisho uses cookies to sign you in and keep you signed in. Your browser also
          remembers whether you picked the light or dark theme.
        </p>
      </LegalSection>

      <LegalSection title="Keeping and deleting your data">
        <ul>
          <li>
            <strong>How long we keep data:</strong> your account and wishlists for as long
            as your account exists. When you ask us to delete your account, we delete
            them, except contribution and payment records, which we keep for as long as
            Indian law requires (for example, tax and accounting rules).
          </li>
          <li>
            To ask about, correct or delete your data, email{" "}
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>. We reply within 15
            days.
          </li>
          <li>
            <strong>Effective date:</strong> 22 December 2026.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Contact">
        <BusinessInfo />
      </LegalSection>
    </LegalPage>
  );
}

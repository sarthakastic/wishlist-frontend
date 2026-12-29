"use client";

import { MailOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAnswerInvitation } from "@/hooks/mutations/use-invitation-mutations";
import { useReceivedInvitations } from "@/hooks/queries/use-invitations";
import type { ReceivedInvitation } from "@/services/invitation.service";

/** Invites waiting for an answer. Shown on every signed-in page; nothing without any. */
export function ReceivedInvitations() {
  const { data: invitations } = useReceivedInvitations();
  if (!invitations?.length) return null;

  return (
    <section aria-label="Wishlist invites" className="mt-6 space-y-3">
      {invitations.map((invitation) => (
        <InvitationCard key={invitation.id} invitation={invitation} />
      ))}
    </section>
  );
}

function InvitationCard({ invitation }: { invitation: ReceivedInvitation }) {
  const answer = useAnswerInvitation();

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-land-lime bg-land-elevated p-5 sm:flex-row sm:items-center">
      <span className="hidden size-11 shrink-0 place-items-center rounded-2xl bg-land-lime text-land-on-lime sm:grid">
        <MailOpen className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-medium [overflow-wrap:anywhere]">
          {invitation.invitedBy} invited you to “{invitation.wishlistTitle}”
        </p>
        <p className="text-sm text-land-muted">
          {invitation.role === "editor"
            ? "You'll be able to add and edit wishes."
            : "You'll be able to see the wishes."}
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <Button
          variant="outline"
          disabled={answer.isPending}
          onClick={() => answer.mutate({ id: invitation.id, accept: false })}
        >
          Decline
        </Button>
        <Button
          disabled={answer.isPending}
          onClick={() => answer.mutate({ id: invitation.id, accept: true })}
        >
          {answer.isPending && answer.variables.accept ? "Joining…" : "Accept"}
        </Button>
      </div>
    </div>
  );
}

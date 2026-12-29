"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, UserMinus, UserPlus, Users, X } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { EmptyState } from "@/components/common/empty-state";
import { fieldA11y, FormField } from "@/components/common/form-field";
import { UserAvatar } from "@/components/common/user-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  useCancelInvitation,
  useSendInvitation,
} from "@/hooks/mutations/use-invitation-mutations";
import { useRemoveCollaborator } from "@/hooks/mutations/use-wishlist-mutations";
import { useSentInvitations } from "@/hooks/queries/use-invitations";
import { collaboratorSchema, type CollaboratorValues } from "@/lib/validation/wishlist";
import type { Collaborator, WishlistDetail } from "@/types/domain/wishlist";

const INVITE_LABEL = {
  pending: "Waiting for reply",
  declined: "Declined",
  expired: "Expired",
} as const;
const ROLE_LABEL = { owner: "Owner", editor: "Editor", viewer: "Viewer" } as const;

export function CollaboratorsPanel({ wishlist }: { wishlist: WishlistDetail }) {
  const isOwner = wishlist.yourRole === "owner";
  const [removing, setRemoving] = useState<Collaborator | null>(null);
  const remove = useRemoveCollaborator(wishlist.id);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div className="space-y-8">
        <section aria-labelledby="collaborators-heading" className="space-y-4">
          <h2 id="collaborators-heading" className="text-xl font-medium">
            People with access
          </h2>
          {wishlist.collaborators.length === 0 ? (
            <EmptyState icon={Users} title="Just you so far" />
          ) : (
            <ul className="divide-y divide-border overflow-hidden rounded-2xl bg-card shadow-soft ring-1 ring-border">
              {wishlist.collaborators.map((person) => (
                <li
                  key={person.userId}
                  className="flex items-center gap-3 px-4 py-4 sm:gap-4 sm:px-5"
                >
                  <UserAvatar name={person.name ?? person.email} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-plum">
                      {person.name ?? person.email}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {person.email}
                    </p>
                  </div>
                  <Badge variant="secondary" className="font-normal">
                    {ROLE_LABEL[person.role]}
                  </Badge>
                  {isOwner && person.role !== "owner" ? (
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Remove ${person.name ?? person.email}`}
                      onClick={() => setRemoving(person)}
                    >
                      <UserMinus />
                    </Button>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </section>
        {isOwner ? <SentInvitations wishlistId={wishlist.id} /> : null}
      </div>

      {isOwner ? <InviteForm wishlistId={wishlist.id} /> : null}

      <ConfirmDialog
        open={removing !== null}
        onOpenChange={(open) => !open && setRemoving(null)}
        title="Remove collaborator?"
        description={`${removing?.name ?? removing?.email ?? "They"} will lose access to this wishlist.`}
        confirmLabel="Remove"
        pending={remove.isPending}
        onConfirm={() =>
          removing &&
          remove.mutate(removing.userId, { onSuccess: () => setRemoving(null) })
        }
      />
    </div>
  );
}

/** People who were invited but aren't on the wishlist: they haven't accepted */
function SentInvitations({ wishlistId }: { wishlistId: number }) {
  const { data: invitations } = useSentInvitations(wishlistId, true);
  const send = useSendInvitation(wishlistId);
  const cancel = useCancelInvitation(wishlistId);
  const busy = send.isPending || cancel.isPending;
  if (!invitations?.length) return null;

  return (
    <section aria-labelledby="invited-heading" className="space-y-4">
      <div className="space-y-1">
        <h2 id="invited-heading" className="text-xl font-medium">
          Invited
        </h2>
        <p className="text-sm text-muted-foreground">
          They can&apos;t open this wishlist until they accept.
        </p>
      </div>
      <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-dashed border-border">
        {invitations.map((invitation) => (
          <li
            key={invitation.id}
            className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-4 sm:px-5"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-dashed border-border text-muted-foreground">
              <Mail className="size-4" />
            </span>
            <div className="min-w-0 flex-1 basis-40">
              <p className="truncate text-sm font-medium text-plum">{invitation.email}</p>
              <p className="text-xs text-muted-foreground">
                {ROLE_LABEL[invitation.role]} once they join
              </p>
            </div>
            <div className="flex items-center gap-1">
              <Badge variant="outline" className="font-normal">
                {INVITE_LABEL[invitation.status]}
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                disabled={busy}
                aria-label={`Send the invite to ${invitation.email} again`}
                onClick={() =>
                  send.mutate(
                    { email: invitation.email, role: invitation.role },
                    { onError: (error) => toast.error(error.message) },
                  )
                }
              >
                Resend
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                disabled={busy}
                aria-label={`Cancel the invite to ${invitation.email}`}
                onClick={() => cancel.mutate(invitation.id)}
              >
                <X />
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function InviteForm({ wishlistId }: { wishlistId: number }) {
  const send = useSendInvitation(wishlistId);
  const form = useForm<CollaboratorValues>({
    resolver: zodResolver(collaboratorSchema),
    defaultValues: { email: "", role: "editor" },
  });
  const { errors } = form.formState;
  const role = useWatch({ control: form.control, name: "role" });

  const onSubmit = form.handleSubmit((values) =>
    send.mutate(values, {
      onSuccess: () => form.reset({ email: "", role: values.role }),
      onError: (error) => form.setError("email", { message: error.message }),
    }),
  );

  return (
    <section
      aria-labelledby="invite-heading"
      className="h-fit space-y-5 rounded-2xl bg-card p-6 shadow-soft ring-1 ring-border"
    >
      <div className="space-y-1">
        <h2 id="invite-heading" className="text-xl font-medium">
          Invite a collaborator
        </h2>
        <p className="text-sm text-muted-foreground">
          They join once they accept. Editors can add and update wishes; viewers can only
          look.
        </p>
      </div>
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <FormField id="collab-email" label="Email" error={errors.email?.message}>
          <Input
            {...fieldA11y("collab-email", errors.email?.message)}
            type="email"
            autoComplete="off"
            placeholder="name@example.com"
            {...form.register("email")}
          />
        </FormField>
        <FormField id="collab-role" label="Role">
          <Select
            value={role}
            onValueChange={(v) => form.setValue("role", v as CollaboratorValues["role"])}
          >
            <SelectTrigger id="collab-role" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="editor">Editor</SelectItem>
              <SelectItem value="viewer">Viewer</SelectItem>
            </SelectContent>
          </Select>
        </FormField>
        <Button type="submit" className="w-full" disabled={send.isPending}>
          <UserPlus data-icon="inline-start" />
          {send.isPending ? "Sending…" : "Send invite"}
        </Button>
      </form>
    </section>
  );
}

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { UserMinus, UserPlus, Users } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";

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
  useAddCollaborator,
  useRemoveCollaborator,
} from "@/hooks/mutations/use-wishlist-mutations";
import { collaboratorSchema, type CollaboratorValues } from "@/lib/validation/wishlist";
import type { Collaborator, WishlistDetail } from "@/types/domain/wishlist";

const ROLE_LABEL = { owner: "Owner", editor: "Editor", viewer: "Viewer" } as const;

export function CollaboratorsPanel({ wishlist }: { wishlist: WishlistDetail }) {
  const isOwner = wishlist.yourRole === "owner";
  const [removing, setRemoving] = useState<Collaborator | null>(null);
  const remove = useRemoveCollaborator(wishlist.id);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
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
                  <p className="truncate text-xs text-muted-foreground">{person.email}</p>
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

      {isOwner ? <AddCollaboratorForm wishlistId={wishlist.id} /> : null}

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

function AddCollaboratorForm({ wishlistId }: { wishlistId: number }) {
  const add = useAddCollaborator(wishlistId);
  const form = useForm<CollaboratorValues>({
    resolver: zodResolver(collaboratorSchema),
    defaultValues: { email: "", role: "editor" },
  });
  const { errors } = form.formState;
  const role = useWatch({ control: form.control, name: "role" });

  const onSubmit = form.handleSubmit((values) =>
    add.mutate(values, {
      onSuccess: () => form.reset({ email: "", role: values.role }),
      onError: (error) =>
        form.setError("email", {
          message:
            error.status === 404
              ? "No Wisho account uses this email yet. Ask them to sign in once first."
              : error.message,
        }),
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
          Editors can add and update wishes. Viewers can only look.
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
        <Button type="submit" className="w-full" disabled={add.isPending}>
          <UserPlus data-icon="inline-start" />
          {add.isPending ? "Inviting…" : "Add collaborator"}
        </Button>
      </form>
    </section>
  );
}

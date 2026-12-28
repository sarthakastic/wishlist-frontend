"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Globe, Lock, Plus, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useFieldArray, useForm, useWatch, type UseFormReturn } from "react-hook-form";
import { toast } from "sonner";

import { artForOccasion, IconPicker, LineArt } from "@/components/wishlist/wishlist-art";
import { ComingSoonBadge, ComingSoonNote } from "@/components/common/coming-soon";
import { fieldA11y, FormField } from "@/components/common/form-field";
import { OccasionSelector } from "@/components/occasion/occasion-selector";
import { StepIndicator } from "@/components/occasion/step-indicator";
import {
  FieldLoading,
  LinkHint,
  LinkLoading,
} from "@/components/wishlist/autofill-loading";
import { VisibilityPicker } from "@/components/wishlist/visibility-picker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { usePublishWishlist } from "@/hooks/mutations/use-wishlist-mutations";
import { useLinkAutofill } from "@/hooks/use-link-autofill";
import { DISPLAY_CURRENCY } from "@/lib/config";
import { formatAmount } from "@/lib/format";
import { getOccasion } from "@/lib/occasions";
import { cn } from "@/lib/utils";
import {
  createWishlistSchema,
  STEP_FIELDS,
  type CreateWishlistValues,
} from "@/lib/validation/create-wishlist";
import { parseAmount } from "@/lib/validation/wishlist";

const STEPS = ["Occasion", "Details", "Wishes", "Preview"];
type Form = UseFormReturn<CreateWishlistValues>;

export function CreateWishlistFlow() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  // Continue was pressed with something missing: show every error, not only touched ones
  const [attempted, setAttempted] = useState(false);
  const publish = usePublishWishlist();

  const form = useForm<CreateWishlistValues>({
    resolver: zodResolver(createWishlistSchema),
    defaultValues: {
      title: "",
      visibility: "private",
      icon: null,
      wishes: [],
      collaborators: [],
    },
    mode: "onTouched",
  });

  async function next() {
    const valid = await form.trigger([...STEP_FIELDS[step]], { shouldFocus: true });
    setAttempted(!valid);
    if (valid) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  const onPublish = form.handleSubmit((values) => {
    publish.mutate(
      {
        title: values.title,
        visibility: values.visibility,
        // The occasion isn't stored, so its drawing is saved as the icon
        icon: values.icon ?? artForOccasion(values.occasion),
        collaboratorEmails: values.collaborators.map((c) => c.email),
        wishes: values.wishes.map((w) => ({
          title: w.title,
          amount: parseAmount(w.amount),
          url: w.url || null,
        })),
      },
      {
        onSuccess: ({ wishlist, failedWishes }) => {
          if (failedWishes.length) {
            toast.warning(
              `Wishlist created, but ${failedWishes.length} wish${failedWishes.length > 1 ? "es" : ""} couldn't be saved: ${failedWishes.map((f) => f.title).join(", ")}`,
            );
          } else {
            toast.success("Your wishlist is live");
          }
          router.push(`/wishes/${wishlist.id}`);
        },
        onError: (error) => {
          // Backend rejects unknown collaborator emails with a 404
          if (error.status === 404 && error.message.startsWith("Users not found")) {
            setStep(2);
            form.setError("root", {
              message: `${error.message.replace("Users not found", "These people don't have a Wisho account yet")}. Remove them, or ask them to sign in once first.`,
            });
          } else {
            form.setError("root", { message: error.message });
          }
        },
      },
    );
  });

  return (
    <form onSubmit={(e) => e.preventDefault()} noValidate className="space-y-10">
      <StepIndicator steps={STEPS} current={step} />

      <div key={step} className="animate-rise">
        {step === 0 ? <OccasionStep form={form} /> : null}
        {step === 1 ? <DetailsStep form={form} /> : null}
        {step === 2 ? <WishesStep form={form} attempted={attempted} /> : null}
        {step === 3 ? <PreviewStep form={form} /> : null}
      </div>

      {form.formState.errors.root ? (
        <p
          role="alert"
          className="rounded-xl bg-error-bg px-4 py-3 text-sm text-error-fg"
        >
          {form.formState.errors.root.message}
        </p>
      ) : null}

      <div className="flex items-center justify-between border-t border-border pt-6">
        <Button
          type="button"
          variant="ghost"
          onClick={() => (step === 0 ? router.push("/wishes") : setStep(step - 1))}
        >
          <ArrowLeft data-icon="inline-start" />
          {step === 0 ? "Cancel" : "Back"}
        </Button>
        {step < STEPS.length - 1 ? (
          <Button type="button" size="lg" onClick={next}>
            Continue
            <ArrowRight data-icon="inline-end" />
          </Button>
        ) : (
          <Button
            type="button"
            size="lg"
            onClick={onPublish}
            disabled={publish.isPending}
          >
            {publish.isPending ? "Publishing…" : "Publish wishlist"}
          </Button>
        )}
      </div>
    </form>
  );
}

function StepHeading({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-8 space-y-2">
      <h2 className="text-2xl font-medium sm:text-3xl">{title}</h2>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

function OccasionStep({ form }: { form: Form }) {
  const selected = useWatch({ control: form.control, name: "occasion" });
  const error = form.formState.errors.occasion?.message;
  return (
    <section>
      <StepHeading
        title="What are we celebrating?"
        description="Choose the occasion. It shapes the suggestions you'll see."
      />
      <OccasionSelector
        value={selected}
        onChange={(v) => form.setValue("occasion", v, { shouldValidate: true })}
      />
      {error ? (
        <p role="alert" className="mt-4 text-sm text-error-fg">
          {error}
        </p>
      ) : null}
      <div className="mt-6">
        <ComingSoonNote>
          The occasion type isn&apos;t saved with your wishlist yet. It&apos;s used for
          this setup only.
        </ComingSoonNote>
      </div>
    </section>
  );
}

function DetailsStep({ form }: { form: Form }) {
  const [occasionType, title, chosenIcon] = useWatch({
    control: form.control,
    name: ["occasion", "title", "icon"],
  });
  const occasion = getOccasion(occasionType ?? "custom");
  const icon = chosenIcon ?? artForOccasion(occasion.type);
  const error = form.formState.errors.title?.message;
  return (
    <section className="grid gap-10 lg:grid-cols-[1fr_320px]">
      <div className="space-y-6">
        <StepHeading
          title="The essentials"
          description="Give your wishlist a name guests will recognise."
        />
        <FormField id="title" label="Wishlist name" error={error}>
          <Input
            {...fieldA11y("title", error)}
            className="h-12 text-base"
            placeholder={`e.g. Priya & Arjun's ${occasion.label}`}
            {...form.register("title")}
          />
        </FormField>

        <IconPicker value={icon} onChange={(v) => form.setValue("icon", v)} />

        <fieldset
          disabled
          className="space-y-5 rounded-2xl border border-dashed border-border p-5"
        >
          <legend className="flex items-center gap-2 px-2 text-sm font-medium text-plum">
            Occasion details <ComingSoonBadge />
          </legend>
          <FormField id="description" label="Description" optional>
            <Textarea
              id="description"
              placeholder="A note for your guests"
              className="bg-card"
            />
          </FormField>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="event-date" label="Event date" optional>
              <Input id="event-date" type="date" className="bg-card" />
            </FormField>
            <FormField id="location" label="Location" optional>
              <Input id="location" placeholder="City or venue" className="bg-card" />
            </FormField>
          </div>
          <FormField id="cover" label="Cover image" optional>
            <Input id="cover" type="file" accept="image/*" className="bg-card" />
          </FormField>
          <ComingSoonNote>
            Wisho can&apos;t store these details yet. They&apos;ll be enabled once the
            backend supports them.
          </ComingSoonNote>
        </fieldset>
      </div>

      <aside className="hidden lg:block">
        <div className="sticky top-28 overflow-hidden rounded-2xl shadow-soft ring-1 ring-border">
          <LineArt kind={icon} className="aspect-square" />
          <div className="bg-card p-5">
            <p className="eyebrow text-gold">{occasion.label}</p>
            <p className="mt-2 font-heading text-2xl leading-tight">
              {title || "Your wishlist"}
            </p>
          </div>
        </div>
      </aside>
    </section>
  );
}

function WishesStep({ form, attempted }: { form: Form; attempted: boolean }) {
  const wishes = useFieldArray({ control: form.control, name: "wishes" });
  const collaborators = useFieldArray({ control: form.control, name: "collaborators" });
  const [occasionType, visibility] = useWatch({
    control: form.control,
    name: ["occasion", "visibility"],
  });
  const occasion = getOccasion(occasionType ?? "custom");
  const errors = form.formState.errors;

  return (
    <section className="space-y-12">
      <div>
        <StepHeading
          title="Add your wishes"
          description="Start with a few. You can always add more later."
        />
        <div className="space-y-4">
          {wishes.fields.map((field, index) => (
            <WishRow
              key={field.id}
              form={form}
              index={index}
              showErrors={attempted}
              titlePlaceholder={occasion.wishIdeas[index % occasion.wishIdeas.length]}
              onRemove={() => wishes.remove(index)}
            />
          ))}
          <Button
            type="button"
            variant="outline"
            className="w-full border-dashed"
            onClick={() =>
              wishes.append(
                { title: "", amount: "", url: "" },
                { focusName: `wishes.${wishes.fields.length}.url` },
              )
            }
          >
            <Plus data-icon="inline-start" />
            Add a wish
          </Button>
          {errors.wishes?.message ? (
            <p className="text-sm text-error-fg">{errors.wishes.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <VisibilityPicker
            value={visibility}
            onChange={(v) => form.setValue("visibility", v)}
          />
          <div className="flex items-center justify-between gap-4 rounded-xl border border-dashed border-border px-4 py-3.5">
            <div className="space-y-0.5">
              <Label
                htmlFor="group-gifting"
                className="flex items-center gap-2 text-sm text-plum"
              >
                Allow group contributions <ComingSoonBadge />
              </Label>
              <p className="text-xs text-muted-foreground">
                Let several guests chip in towards one wish.
              </p>
            </div>
            <Switch id="group-gifting" disabled />
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-[0.82rem] font-medium text-plum">Collaborators</p>
          <p className="text-xs text-muted-foreground">
            Collaborators can add and edit wishes with you. They need to have signed in to
            Wisho once.
          </p>
          {collaborators.fields.map((field, index) => {
            const error = errors.collaborators?.[index]?.email?.message;
            return (
              <div key={field.id} className="flex items-start gap-2">
                <div className="flex-1">
                  <Input
                    {...fieldA11y(`collab-${index}`, error)}
                    type="email"
                    aria-label={`Collaborator ${index + 1} email`}
                    placeholder="name@example.com"
                    {...form.register(`collaborators.${index}.email`)}
                  />
                  {error ? (
                    <p
                      id={`collab-${index}-error`}
                      className="mt-1.5 text-xs text-error-fg"
                    >
                      {error}
                    </p>
                  ) : null}
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={`Remove collaborator ${index + 1}`}
                  onClick={() => collaborators.remove(index)}
                >
                  <X />
                </Button>
              </div>
            );
          })}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => collaborators.append({ email: "" })}
          >
            <Plus data-icon="inline-start" />
            Add collaborator
          </Button>
        </div>
      </div>
    </section>
  );
}

function WishRow({
  form,
  index,
  showErrors,
  titlePlaceholder,
  onRemove,
}: {
  form: Form;
  index: number;
  showErrors: boolean;
  titlePlaceholder: string;
  onRemove: () => void;
}) {
  const url = useWatch({ control: form.control, name: `wishes.${index}.url` }) ?? "";
  const { errors, touchedFields } = form.formState;
  const touched = touchedFields.wishes?.[index];
  // A new row is validated as soon as it's added; wait until it has been used
  const errorFor = (field: "title" | "amount" | "url") =>
    showErrors || touched?.[field] ? errors.wishes?.[index]?.[field]?.message : undefined;
  const autofill = useLinkAutofill({
    url,
    getValues: () => form.getValues(`wishes.${index}`),
    setField: (field, value) => {
      form.setValue(`wishes.${index}.${field}`, value, { shouldDirty: true });
      form.clearErrors(`wishes.${index}.${field}`);
    },
    focusField: (field) => form.setFocus(`wishes.${index}.${field}`),
  });

  return (
    <div className="grid gap-4 rounded-2xl bg-card p-5 shadow-soft ring-1 ring-border sm:grid-cols-[1.4fr_1.4fr_0.8fr_auto] sm:items-start">
      <FormField
        id={`wish-${index}-url`}
        label="Link"
        optional
        hint={
          <LinkHint
            loading={autofill.loading}
            message={autofill.message}
            fallback="Paste a link to fill in the rest"
          />
        }
        error={errorFor("url")}
      >
        <LinkLoading loading={autofill.loading}>
          <Input
            {...fieldA11y(`wish-${index}-url`, errorFor("url"))}
            type="url"
            placeholder="https://"
            aria-busy={autofill.loading}
            {...form.register(`wishes.${index}.url`)}
            onPaste={autofill.onPaste}
          />
        </LinkLoading>
      </FormField>
      <FormField id={`wish-${index}-title`} label="Wish" error={errorFor("title")}>
        <FieldLoading loading={autofill.loading} className="w-3/5">
          <Input
            {...fieldA11y(`wish-${index}-title`, errorFor("title"))}
            placeholder={titlePlaceholder}
            {...form.register(`wishes.${index}.title`)}
          />
        </FieldLoading>
      </FormField>
      <FormField
        id={`wish-${index}-amount`}
        label={`Amount (${DISPLAY_CURRENCY})`}
        error={errorFor("amount")}
      >
        <FieldLoading loading={autofill.loading} className="w-16">
          <Input
            {...fieldA11y(`wish-${index}-amount`, errorFor("amount"))}
            inputMode="decimal"
            placeholder="25000"
            {...form.register(`wishes.${index}.amount`)}
          />
        </FieldLoading>
      </FormField>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="sm:mt-7"
        aria-label={`Remove wish ${index + 1}`}
        onClick={onRemove}
      >
        <Trash2 />
      </Button>
    </div>
  );
}

function PreviewStep({ form }: { form: Form }) {
  const values = form.getValues();
  const occasion = getOccasion(values.occasion ?? "custom");
  const total = values.wishes.reduce((sum, w) => sum + (Number(w.amount) || 0), 0);
  const isPublic = values.visibility === "public";

  return (
    <section>
      <StepHeading
        title="Preview and publish"
        description="This is how your wishlist will look to the people you share it with."
      />
      <div className="overflow-hidden rounded-3xl bg-card shadow-soft ring-1 ring-border">
        <div className="flex flex-col-reverse bg-land-elevated sm:flex-row">
          <div className="flex flex-1 flex-col justify-end p-6 sm:p-10">
            <p className="eyebrow text-gold">{occasion.label}</p>
            <p className="mt-2 font-heading text-3xl sm:text-4xl">{values.title}</p>
          </div>
          <LineArt
            kind={values.icon ?? artForOccasion(occasion.type)}
            className="h-44 sm:h-60 sm:w-[45%] sm:shrink-0"
          />
        </div>
        <div className="grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
          <Fact label="Wishes" value={String(values.wishes.length)} />
          <Fact label="Total value" value={formatAmount(total)} />
          <Fact
            label="Visibility"
            value={
              <span className="flex items-center gap-1.5">
                {isPublic ? <Globe className="size-4" /> : <Lock className="size-4" />}
                {isPublic ? "Public" : "Private"}
              </span>
            }
          />
        </div>
        {values.wishes.length ? (
          <ul className="divide-y divide-border border-t border-border">
            {values.wishes.map((wish, index) => (
              <li
                key={index}
                className="flex items-center justify-between gap-4 px-6 py-4 sm:px-8"
              >
                <span className="truncate text-plum">{wish.title}</span>
                <span className="font-medium text-burgundy tabular-nums">
                  {formatAmount(Number(wish.amount) || 0)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="border-t border-border px-8 py-5 text-sm text-muted-foreground">
            No wishes yet. You can add them after publishing.
          </p>
        )}
        {values.collaborators.length ? (
          <p
            className={cn(
              "border-t border-border px-6 py-4 text-sm text-muted-foreground sm:px-8",
            )}
          >
            Shared with{" "}
            {values.collaborators.map((c) => c.email.trim().toLowerCase()).join(", ")}
          </p>
        ) : null}
      </div>
    </section>
  );
}

function Fact({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="space-y-1">
      <p className="eyebrow">{label}</p>
      <p className="font-heading text-2xl text-plum">{value}</p>
    </div>
  );
}

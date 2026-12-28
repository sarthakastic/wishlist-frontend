"use client";

import { useEffect, useRef, useState, type ClipboardEvent } from "react";

import { linkPreviewService, type LinkPreview } from "@/services/link-preview.service";

interface WishDetails {
  title: string;
  amount: string;
  url: string;
}

type Status =
  | { url: string; state: "loading" }
  | { url: string; state: "done"; message: string }
  | null;

/**
 * Fills a wish's name and price when a product link is pasted. Only empty fields, or
 * ones it filled itself, are changed: never something the person typed.
 */
export function useLinkAutofill({
  url,
  getValues,
  setField,
  focusField,
}: {
  /** The link field's current value */
  url: string;
  getValues: () => WishDetails | undefined;
  setField: (field: keyof WishDetails, value: string) => void;
  focusField: (field: "title" | "amount") => void;
}) {
  const [status, setStatus] = useState<Status>(null);
  const filled = useRef({ title: "", amount: "" });
  // Replies arrive later, when a row may have moved or the form may have closed
  const latest = useRef({ getValues, setField, focusField });
  useEffect(() => {
    latest.current = { getValues, setField, focusField };
  });

  async function lookUp(link: string, input: HTMLInputElement) {
    setStatus({ url: link, state: "loading" });
    const preview = await linkPreviewService.read(link).catch(() => null);

    const values = latest.current.getValues();
    // The link was changed, or the form was saved or closed, while we waited
    if (values?.url.trim() !== link) return;

    let changed = false;
    for (const field of ["title", "amount"] as const) {
      const value = preview?.[field] ?? "";
      const current = values[field].trim();
      if (current && current !== filled.current[field]) continue;
      // A new link also clears what the previous link filled in
      if (value !== current) latest.current.setField(field, value);
      filled.current[field] = value;
      if (value) changed = true;
    }
    const after = latest.current.getValues();
    const hasAmount = Boolean(after?.amount.trim());
    // Go to what's left to type, unless they've already moved on themselves
    if (document.activeElement === input) {
      if (!after?.title.trim()) latest.current.focusField("title");
      else if (!hasAmount) latest.current.focusField("amount");
    }
    setStatus({
      url: link,
      state: "done",
      message: describe(preview, changed, hasAmount),
    });
  }

  function onPaste(event: ClipboardEvent<HTMLInputElement>) {
    const pasted = event.clipboardData.getData("text").trim();
    // Shop apps share text like "Look at this! https://…"
    const link = pasted.match(/https?:\/\/\S+/i)?.[0];
    const { selectionStart, selectionEnd, value } = event.currentTarget;
    const replacesAll = selectionStart === 0 && selectionEnd === value.length;
    if (!link || !replacesAll) return;

    event.preventDefault();
    setField("url", link);
    void lookUp(link, event.currentTarget);
  }

  const current = status?.url === url.trim() ? status : null;
  const loading = current?.state === "loading";
  const message = loading
    ? "Getting the name and price…"
    : current?.state === "done"
      ? current.message
      : "";

  return { onPaste, loading, message };
}

function describe(preview: LinkPreview | null, changed: boolean, hasAmount: boolean) {
  if (!preview || (!preview.title && !preview.amount))
    return "Couldn't read this shop. Please type in the name and price.";
  if (!changed)
    return hasAmount
      ? "Kept the details you typed."
      : "Couldn't find the price. Please add it.";
  if (preview.fromLinkOnly)
    return hasAmount
      ? `${preview.shop} doesn't share details, so the name is from the link. Please check it.`
      : `${preview.shop} doesn't share prices with us. Please add the price and check the name.`;
  if (!preview.amount && !hasAmount)
    return `Name from ${preview.shop}. Please add the price.`;
  return `Filled in from ${preview.shop}. Please check the details.`;
}

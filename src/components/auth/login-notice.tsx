import { CircleAlert, Clock } from "lucide-react";

const MESSAGES: Record<string, { text: string; tone: "error" | "info" }> = {
  expired: { text: "Your session has ended. Please sign in again.", tone: "info" },
  google_denied: { text: "Google sign-in was cancelled.", tone: "info" },
  google_userinfo: {
    text: "We couldn't read your Google profile. Please try again.",
    tone: "error",
  },
};

export async function LoginNotice({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const key = [params.error, params.reason].find(
    (v): v is string => typeof v === "string",
  );
  const message = key ? MESSAGES[key] : undefined;
  if (!message) return null;

  const Icon = message.tone === "error" ? CircleAlert : Clock;
  // Styled for the acid-lime sign-in pages
  return (
    <p
      role="status"
      className={
        message.tone === "error"
          ? "flex items-center gap-2 rounded-2xl border border-land-lime bg-land-elevated px-4 py-3 text-sm text-land-text"
          : "flex items-center gap-2 rounded-2xl border border-land-border bg-land-elevated px-4 py-3 text-sm text-land-muted"
      }
    >
      <Icon className="size-4 shrink-0" />
      {message.text}
    </p>
  );
}

"use client";

import { useSyncExternalStore } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { useCurrentUser } from "@/hooks/queries/use-current-user";

function greetingFor(hour: number) {
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

const noopSubscribe = () => () => {};

/** Greeting uses the viewer's local clock; the server renders a neutral one. */
function useGreeting() {
  return useSyncExternalStore(
    noopSubscribe,
    () => greetingFor(new Date().getHours()),
    () => "Welcome",
  );
}

export function WelcomeSection() {
  const greeting = useGreeting();
  const { data: user } = useCurrentUser();
  const firstName = user?.name.split(" ")[0];

  return (
    <section className="animate-rise space-y-3">
      <p className="eyebrow">Your Wisho</p>
      <h1 className="text-3xl font-medium sm:text-[2.6rem] sm:leading-tight">
        {greeting}
        {firstName ? (
          <>
            , <span className="text-burgundy italic">{firstName}</span>
          </>
        ) : user === undefined ? (
          <Skeleton className="ml-3 inline-block h-9 w-40 bg-blush align-middle" />
        ) : null}
      </h1>
      <p className="max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
        Create, manage and fulfil wishes for life&apos;s special moments.
      </p>
    </section>
  );
}

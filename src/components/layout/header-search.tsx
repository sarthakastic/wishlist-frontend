"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/** Searches wishlist titles (the only searchable data the backend exposes). */
export function HeaderSearch({ className }: { className?: string }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const q = query.trim();
    router.push(q ? `/wishes?q=${encodeURIComponent(q)}` : "/wishes");
  }

  return (
    <form role="search" onSubmit={onSubmit} className={cn("relative", className)}>
      <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search wishlists"
        aria-label="Search wishlists"
        className="h-10 rounded-full border-border bg-white/80 pl-10 shadow-none"
      />
    </form>
  );
}

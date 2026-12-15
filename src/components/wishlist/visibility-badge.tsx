import { Globe, Lock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { Visibility } from "@/types/domain/wishlist";

export function VisibilityBadge({ visibility }: { visibility: Visibility }) {
  const isPublic = visibility === "public";
  return (
    <Badge
      variant="outline"
      className="gap-1 border-white/60 bg-white/90 font-normal text-[#090b0b] backdrop-blur"
    >
      {isPublic ? <Globe className="size-3" /> : <Lock className="size-3" />}
      {isPublic ? "Public" : "Private"}
    </Badge>
  );
}

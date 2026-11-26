import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ComingSoonBadge } from "@/components/common/coming-soon";

export function QuickActionCard({
  title,
  description,
  href,
  image,
  comingSoon = false,
}: {
  title: string;
  description: string;
  href: string;
  image: string;
  comingSoon?: boolean;
}) {
  return (
    <Link
      href={href}
      className="group relative flex min-h-44 flex-col justify-end overflow-hidden rounded-2xl p-5 text-ivory shadow-soft ring-1 ring-border outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/35 to-plum/5" />
      {comingSoon ? (
        <div className="absolute top-4 left-4">
          <ComingSoonBadge className="border-gold/70 bg-plum/50 text-gold" />
        </div>
      ) : null}
      <span className="absolute top-4 right-4 grid size-8 place-items-center rounded-full bg-white/15 backdrop-blur transition-colors group-hover:bg-white/30">
        <ArrowUpRight className="size-4" />
      </span>
      <div className="relative space-y-1">
        <p className="font-heading text-xl">{title}</p>
        <p className="text-sm text-ivory/80">{description}</p>
      </div>
    </Link>
  );
}

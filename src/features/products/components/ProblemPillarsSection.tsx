import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SkeletonImage } from "@/components/ui/skeleton-image";
import { PROBLEM_PILLARS } from "@/features/products/utils/problem-taxonomy";

export function ProblemPillarsSection() {
  return (
    <section
      id="pick-your-problem"
      aria-labelledby="pick-your-problem-heading"
      className="space-y-6 sm:space-y-8"
    >
      <div className="max-w-2xl space-y-2">
        <p className="text-xs font-semibold tracking-[0.06em] text-primary">
          Chagua Shida Yako · Start With How You Feel
        </p>
        <h2
          id="pick-your-problem-heading"
          className="font-display text-2xl font-medium leading-tight tracking-tight text-foreground text-balance sm:text-3xl"
        >
          What do you want relief from today?
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          Tap the problem closest to what you feel. We will show you the exact
          herbs with plain guidance in brackets.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
        {PROBLEM_PILLARS.map((pillar, index) => (
          <Link
            key={pillar.id}
            href={`/products?problem=${encodeURIComponent(pillar.id)}`}
            className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-[0_14px_28px_-16px_rgba(20,34,27,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="relative aspect-[4/3] overflow-hidden border-b border-border/60 bg-muted/45">
              <SkeletonImage
                src={pillar.image}
                alt={pillar.imageAlt}
                priority={index < 2}
                useNextImage
                sizes="(max-width: 640px) 100vw, 50vw"
                className="transition-transform duration-300 ease-out group-hover:scale-[1.02]"
              />
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="text-xs font-semibold text-primary">
                {pillar.swahiliTag}
              </p>

              <h3 className="mt-1.5 font-display text-xl font-medium leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
                {pillar.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pillar.signsText}
              </p>

              <p className="mt-3 text-xs text-muted-foreground/90">
                {pillar.remediesPreview}
              </p>

              <div className="mt-auto pt-4">
                <span className="inline-flex items-center gap-1.5 border-t border-border/70 pt-3.5 text-sm font-medium text-primary">
                  <span>{pillar.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

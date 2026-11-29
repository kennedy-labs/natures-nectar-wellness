import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { SkeletonImage } from "@/components/ui/skeleton-image";
import { getWhatsAppUrl } from "@/config/env.client";
import { CUSTOMER_STORIES } from "@/features/products/utils/problem-taxonomy";

export function BeforeAfterStoriesSection() {
  const storyInquiryUrl = getWhatsAppUrl(
    "Habari Nature's Nectar, niliona hadithi za wateja wenu. Naomba ushauri kuhusu dawa ya shida yangu."
  );

  return (
    <section
      aria-labelledby="before-after-heading"
      className="space-y-6 rounded-2xl border border-border bg-card p-5 sm:p-8"
    >
      <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="relative overflow-hidden rounded-xl border border-border/70 bg-muted/40 lg:col-span-5">
          <div className="aspect-[16/9] h-full min-h-[220px] lg:aspect-auto">
            <SkeletonImage
              src="/images/storefront/story-before-after-kenya.jpg"
              alt="Smiling Kenyan woman in a sunlit kitchen enjoying warm herbal tea after overcoming daily discomfort"
              useNextImage
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-4 lg:col-span-7">
          <p className="text-xs font-semibold tracking-[0.06em] text-primary">
            Kabla na Baada · Real Kenyan Daily Routines
          </p>
          <h2
            id="before-after-heading"
            className="font-display text-2xl font-medium leading-tight tracking-tight text-foreground text-balance sm:text-3xl"
          >
            How Kenyans go from daily discomfort to steady comfort in 2–4 weeks
          </h2>
          <p className="max-w-[58ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
            Most customers start with one simple morning or evening cup—no
            complicated schedules. Consistency with pure herbs makes the
            difference.
          </p>

          {storyInquiryUrl ? (
            <div className="pt-1">
              <a
                href={storyInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Ask how to start your routine on WhatsApp</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 border-t border-border pt-6 md:grid-cols-3 md:gap-5">
        {CUSTOMER_STORIES.map((story) => (
          <article
            key={story.id}
            className="flex h-full flex-col justify-between rounded-xl border border-border/85 bg-background p-5"
          >
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-primary">
                  {story.nameLocation}
                </p>
                <h3 className="mt-1 font-display text-lg font-medium leading-snug text-foreground">
                  {story.concernLabel}
                </h3>
              </div>

              <div className="space-y-2 border-t border-border/60 pt-3 text-sm leading-relaxed">
                <p className="text-muted-foreground">{story.beforeText}</p>
                <p className="text-foreground/90">{story.routineText}</p>
                <p className="font-medium text-primary">{story.afterText}</p>
              </div>
            </div>

            <div className="mt-4 border-t border-border/60 pt-3.5">
              <Link
                href={`/products?problem=${encodeURIComponent(story.pillarId)}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                <span>{story.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        Natural herbal foods support everyday comfort and wellness across 2–4
        weeks of consistent use. They are not intended to replace urgent doctor
        care or prescribed medication.
      </p>
    </section>
  );
}

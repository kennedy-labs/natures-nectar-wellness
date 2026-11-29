import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { InlineBotanicalSearch } from "@/components/layout/InlineBotanicalSearch";
import { StorefrontWhatsAppInvitation } from "@/components/layout/StorefrontWhatsAppInvitation";
import { Button } from "@/components/ui/button";
import { SkeletonImage } from "@/components/ui/skeleton-image";
import { getWhatsAppUrl } from "@/config/env.client";
import {
  DEFAULT_OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "@/config/site";
import { BeforeAfterStoriesSection } from "@/features/products/components/BeforeAfterStoriesSection";
import { CustomerStoriesSection } from "@/features/products/components/CustomerStoriesSection";
import { ProblemPillarsSection } from "@/features/products/components/ProblemPillarsSection";
import { ProductGrid } from "@/features/products/components/ProductGrid";
import { selectAdShowcaseProducts } from "@/features/products/utils/problem-taxonomy";
import { DEFAULT_STOREFRONT_WHATSAPP_MESSAGE } from "@/features/whatsapp/utils/whatsapp.utils";
import { getAllProducts } from "@/server/services/product.service";

export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    absolute: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function HomePage() {
  const allProducts = await getAllProducts();
  const showcaseProducts = selectAdShowcaseProducts(allProducts, 6);
  const whatsappUrl = getWhatsAppUrl(DEFAULT_STOREFRONT_WHATSAPP_MESSAGE);

  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-6 sm:gap-14 sm:px-6 sm:py-10 md:gap-16 md:py-12">
      {/* Band 1: Ad-Converting Kenyan Mobile-First Hero */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-[#13241A]">
        <div className="absolute inset-0">
          <SkeletonImage
            src="/images/storefront/hero-kenyan-wellness.jpg"
            alt="Smiling Kenyan woman enjoying warm herbal tea in a sunlit Nairobi home garden"
            priority
            useNextImage
            sizes="(max-width: 1280px) 100vw, 1152px"
            className="object-cover object-[75%_28%] sm:object-right"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 z-20 bg-gradient-to-b from-[#102117]/90 via-[#102117]/80 to-[#102117]/92 lg:bg-gradient-to-r lg:from-[#102117]/95 lg:via-[#102117]/78 lg:to-[#102117]/25"
          />
        </div>

        <div className="relative z-30 flex flex-col justify-center px-5 py-9 sm:px-9 sm:py-12 lg:max-w-2xl lg:px-12 lg:py-14">
          <p className="text-xs font-semibold tracking-[0.06em] text-[#DCEADF]">
            Mitishamba Safi · Nairobi &amp; Countrywide Delivery
          </p>

          <h1 className="mt-3 font-display text-[clamp(1.95rem,4.1vw,3.15rem)] font-medium leading-[1.12] tracking-tight text-white text-balance">
            Tired, Stomach Acid, or Joint Pain? Get Real Kenyan Herbal Care.
          </h1>

          <p className="mt-3.5 max-w-[52ch] text-sm leading-relaxed text-[#E7EFE9] sm:text-base">
            Tumbo na gesi, uchovu, pressure au maumivu ya mifupa — pata dawa
            asili za mitishamba zilizoandaliwa kwa uwazi, ulipe na M-Pesa.
          </p>

          <div className="mt-6 max-w-lg">
            <InlineBotanicalSearch
              variant="hero"
              placeholder="Search acid, tumbo, pressure, nguvu, or herb..."
            />
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              asChild
              size="lg"
              className="min-h-11 w-full bg-[#FCFBF8] text-[#14221B] hover:bg-[#EFECE4] sm:w-auto"
            >
              <a href="#pick-your-problem">
                <span>Chagua Shida Yako · Pick Your Problem</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>
            </Button>

            {whatsappUrl ? (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="min-h-11 w-full border-white/35 bg-[#13241A]/65 text-white hover:bg-white/15 hover:text-white sm:w-auto"
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Uliza WhatsApp</span>
                </a>
              </Button>
            ) : null}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#D5E4D9]">
            <span>100% Natural Herbs</span>
            <span aria-hidden="true">·</span>
            <span>Lipia na M-Pesa au Cash</span>
            <span aria-hidden="true">·</span>
            <span>Free Delivery Inside Nairobi</span>
          </div>
        </div>
      </div>

      {/* Band 2: Visual 4-Card Problem Picker */}
      <ProblemPillarsSection />

      {/* Band 3: Real Kenyan Before & After Story Strip */}
      <BeforeAfterStoriesSection />

      {/* Band 4: Most Ordered Remedies (Retained Name + Bracketed Problem) */}
      {showcaseProducts.length > 0 ? (
        <div className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold tracking-[0.06em] text-primary">
                Dawa Zinazotumiwa Sana · Best Sellers
              </p>
              <h2 className="font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                Popular Kenyan Herbal Remedies
              </h2>
              <p className="text-sm text-muted-foreground sm:text-base">
                Every bottle keeps its original name with what it solves clearly
                written in brackets.
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              <span>See all remedies</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <ProductGrid products={showcaseProducts} />
        </div>
      ) : null}

      {/* Band 5: Customer Stories Social Proof Quotes */}
      <CustomerStoriesSection />

      {/* Band 6: Direct Kenyan WhatsApp Concierge */}
      <StorefrontWhatsAppInvitation />
    </section>
  );
}

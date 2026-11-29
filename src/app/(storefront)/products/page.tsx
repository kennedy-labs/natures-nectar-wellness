import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, X } from "lucide-react";

import { InlineBotanicalSearch } from "@/components/layout/InlineBotanicalSearch";
import { Button } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/config/env.client";
import { DEFAULT_OG_IMAGE, getAbsoluteUrl } from "@/config/site";
import { ProductGrid } from "@/features/products/components/ProductGrid";
import {
  PROBLEM_PILLARS,
  getProblemPillarById,
} from "@/features/products/utils/problem-taxonomy";
import { cn } from "@/lib/utils";
import { getStorefrontCategories } from "@/server/services/category.service";
import { searchStorefrontProducts } from "@/server/services/product.service";

export const dynamic = "force-dynamic";

type ProductsPageProps = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    problem?: string;
  }>;
};

export async function generateMetadata(
  props: ProductsPageProps
): Promise<Metadata> {
  const params = await props.searchParams;
  const query = params.q?.trim();
  const activePillar = getProblemPillarById(params.problem?.trim());

  const title = query
    ? `Results for "${query}" — Herbal Remedies`
    : activePillar
      ? `${activePillar.title} (${activePillar.swahiliTag})`
      : "Herbal Remedies & Natural Care in Kenya";
  const description =
    "Find Kenyan herbal remedies by everyday health problem—stomach acid, energy, pressure, joints, and women's care. Order easily with M-Pesa.";

  return {
    title,
    description,
    alternates: {
      canonical: "/products",
    },
    ...(query || activePillar ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: `${title} | Nature's Nectar Wellness`,
      description,
      url: "/products",
      type: "website",
      images: [{ url: DEFAULT_OG_IMAGE }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Nature's Nectar Wellness`,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function ProductsPage(props: ProductsPageProps) {
  const params = await props.searchParams;
  const activeQuery = params.q?.trim() || "";
  const activeCategorySlug = params.category?.trim() || "";
  const activeProblemId = params.problem?.trim() || "";

  const [products, categories] = await Promise.all([
    searchStorefrontProducts({
      query: activeQuery || undefined,
      categorySlug: activeCategorySlug || undefined,
      problemId: activeProblemId || undefined,
    }),
    getStorefrontCategories(),
  ]);

  const activeCategory = categories.find(
    (cat) => cat.slug === activeCategorySlug
  );
  const activeProblem = getProblemPillarById(activeProblemId);
  const whatsappUrl = getWhatsAppUrl(
    activeQuery
      ? `Habari, natafuta dawa ya "${activeQuery}". Naomba ushauri.`
      : "Habari, naomba kusaidiwa kuchagua dawa inayonifaa."
  );

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: activeProblem
      ? `${activeProblem.title} — Herbal Remedies`
      : activeCategory
        ? `${activeCategory.name} — Herbal Remedies`
        : "Herbal Remedies in Kenya",
    url: getAbsoluteUrl("/products"),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: getAbsoluteUrl(`/products/${product.slug}`),
        name: product.name,
      })),
    },
  };

  function buildFilterHref(opts: {
    categorySlug?: string;
    problemId?: string;
  }) {
    const nextParams = new URLSearchParams();
    if (activeQuery) {
      nextParams.set("q", activeQuery);
    }
    if (opts.problemId) {
      nextParams.set("problem", opts.problemId);
    }
    if (opts.categorySlug) {
      nextParams.set("category", opts.categorySlug);
    }
    const qs = nextParams.toString();
    return qs ? `/products?${qs}` : "/products";
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema),
        }}
      />

      {/* Unified Catalog Command Header */}
      <header className="mb-8 space-y-5 border-b border-border pb-6 sm:mb-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-[0.06em] text-primary">
              {activeProblem
                ? `${activeProblem.swahiliTag} · Chagua Dawa Yako`
                : "Duka la Mitishamba · Every Herb Explained Simply"}
            </p>
            <div className="flex flex-wrap items-baseline gap-3">
              <h1 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                {activeProblem
                  ? activeProblem.title
                  : activeCategory
                    ? activeCategory.name
                    : "All Herbal Remedies"}
              </h1>
              <span className="text-sm text-muted-foreground tabular-nums">
                {products.length}{" "}
                {products.length === 1 ? "remedy" : "remedies"}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {activeProblem
                ? activeProblem.signsText
                : "Tap a health problem below or search by symptom (tumbo, nguvu, pressure, joints) to find what helps."}
            </p>
          </div>

          <InlineBotanicalSearch
            key={activeQuery}
            variant="subbar"
            initialQuery={activeQuery}
            placeholder="Search acid, tumbo, pressure, nguvu, or herb..."
            className="w-full lg:max-w-sm"
          />
        </div>

        {/* Symptom Problem Filter Row */}
        <nav
          aria-label="Filter remedies by health problem"
          className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <Link
            href={buildFilterHref({
              categorySlug: activeCategorySlug || undefined,
              problemId: undefined,
            })}
            className={cn(
              "inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-md border px-3.5 text-xs font-medium transition-colors",
              !activeProblemId
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:border-primary/45"
            )}
          >
            All Problems
          </Link>
          {PROBLEM_PILLARS.map((pillar) => (
            <Link
              key={pillar.id}
              href={buildFilterHref({
                categorySlug: activeCategorySlug || undefined,
                problemId: pillar.id,
              })}
              className={cn(
                "inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-md border px-3.5 text-xs font-medium transition-colors",
                activeProblemId === pillar.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/45 hover:text-foreground"
              )}
            >
              {pillar.swahiliTag}
            </Link>
          ))}
        </nav>

        {/* Category Filter Row */}
        {categories.length > 0 ? (
          <nav
            aria-label="Filter products by category"
            className="-mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <Link
              href={buildFilterHref({
                categorySlug: undefined,
                problemId: activeProblemId || undefined,
              })}
              className={cn(
                "inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-md px-2.5 text-xs font-medium transition-colors",
                !activeCategorySlug
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              All types
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={buildFilterHref({
                  categorySlug: cat.slug,
                  problemId: activeProblemId || undefined,
                })}
                className={cn(
                  "inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2.5 text-xs font-medium transition-colors",
                  activeCategorySlug === cat.slug
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span>{cat.name}</span>
                <span className="opacity-70 tabular-nums">
                  ({cat.productCount})
                </span>
              </Link>
            ))}
          </nav>
        ) : null}

        {activeQuery || activeCategory || activeProblem ? (
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground sm:text-sm">
            <p>
              Showing{" "}
              <strong className="font-semibold tabular-nums text-foreground">
                {products.length}
              </strong>{" "}
              {products.length === 1 ? "remedy" : "remedies"}
              {activeProblem ? ` for ${activeProblem.swahiliTag}` : ""}
              {activeCategory ? ` in ${activeCategory.name}` : ""}
              {activeQuery ? ` matching "${activeQuery}"` : ""}.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-1 font-medium text-primary underline-offset-4 hover:underline"
            >
              <X className="h-3.5 w-3.5" />
              Show all remedies
            </Link>
          </div>
        ) : null}
      </header>

      {products.length > 0 ? (
        <ProductGrid products={products} />
      ) : (
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <h2 className="font-display text-xl font-medium text-foreground">
            Hatujapata hiyo hapa — let us help you
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            No remedies matched those filters. Reset filters or message our
            Nairobi team on WhatsApp and tell us what you feel.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild size="sm">
              <Link href="/products">Show all remedies</Link>
            </Button>
            {whatsappUrl ? (
              <Button asChild size="sm" variant="outline">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4 text-primary" />
                  <span>Ask on WhatsApp</span>
                </a>
              </Button>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}

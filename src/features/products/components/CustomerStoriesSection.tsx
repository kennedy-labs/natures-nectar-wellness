import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";

type CustomerQuote = {
  id: string;
  quote: string;
  customerName: string;
  location: string;
  remedyName: string;
  problemTag: string;
  href: string;
};

const CUSTOMER_QUOTES: readonly CustomerQuote[] = [
  {
    id: "quote-mercy-nairobi",
    quote:
      "\"I used to carry antacids in my handbag every day. Two weeks on Aci-Cure and warm water before breakfast calmed my stomach completely.\"",
    customerName: "Mercy W.",
    location: "Roysambu, Nairobi",
    remedyName: "Aci-Cure",
    problemTag: "Stomach Acid & Ulcers",
    href: "/products/aci-cure",
  },
  {
    id: "quote-brian-eldoret",
    quote:
      "\"After long matatu and shop hours, I would get home completely drained. Shilajit gave me steady strength without any caffeine crash.\"",
    customerName: "Brian K.",
    location: "Eldoret",
    remedyName: "Shilajit (100g)",
    problemTag: "Energy & Stamina",
    href: "/products/shilajit-100g",
  },
  {
    id: "quote-fatuma-mombasa",
    quote:
      "\"Nilikuwa na shida ya pressure na uchovu asubuhi. Black Jack na ushauri wa WhatsApp vimenisaidia sana — package ilifika Mombasa bila stress.\"",
    customerName: "Fatuma H.",
    location: "Nyali, Mombasa",
    remedyName: "Black Jack (Biden Pilosa)",
    problemTag: "Pressure & Sugar Care",
    href: "/products/black-jack-biden-pilosa-100g",
  },
  {
    id: "quote-peter-thika",
    quote:
      "\"Buying Muiri was simple because the site explained clearly what it helps with. Paid on M-Pesa and got my parcel the same afternoon.\"",
    customerName: "Peter M.",
    location: "Thika Town",
    remedyName: "Prunus Africana (Muiri)",
    problemTag: "Men's Care",
    href: "/products/prunus-africana-muiri",
  },
  {
    id: "quote-amina-kisumu",
    quote:
      "\"Qasil Powder cleared my dark marks faster than expensive creams, and Chasteberry helped settle my monthly cycle cramps.\"",
    customerName: "Amina O.",
    location: "Milimani, Kisumu",
    remedyName: "Qasil Powder (100g)",
    problemTag: "Skin & Women's Balance",
    href: "/products/qasil-powder-100g",
  },
  {
    id: "quote-grace-nakuru",
    quote:
      "\"My mother's knees used to stiffen every cold morning in Nakuru. After one tin of Arthritis blend, she walks around the shamba with ease.\"",
    customerName: "Grace N.",
    location: "Nakuru",
    remedyName: "Arthritis (100gm)",
    problemTag: "Joint & Knee Relief",
    href: "/products/arthritis-100gm",
  },
] as const;

export function CustomerStoriesSection() {
  return (
    <section
      aria-labelledby="customer-stories-heading"
      className="space-y-6 sm:space-y-8"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold tracking-[0.06em] text-primary">
            Customer Stories · Wateja Wetu Wanasema Nini
          </p>
          <h2
            id="customer-stories-heading"
            className="font-display text-2xl font-medium leading-tight tracking-tight text-foreground text-balance sm:text-3xl"
          >
            Honest words from Kenyans using our remedies every day
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            From Nairobi to Mombasa, Nakuru, Eldoret, and Kisumu—see what
            everyday shoppers experienced after ordering.
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex min-h-10 shrink-0 items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          <span>Shop all remedies</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {CUSTOMER_QUOTES.map((item) => (
          <article
            key={item.id}
            className="flex h-full flex-col justify-between rounded-xl border border-border bg-card p-5 sm:p-6"
          >
            <div className="space-y-3">
              <Quote
                aria-hidden="true"
                className="h-4 w-4 text-primary/65"
              />
              <blockquote className="text-sm leading-relaxed text-foreground sm:text-[15px]">
                {item.quote}
              </blockquote>
            </div>

            <div className="mt-5 border-t border-border/70 pt-3.5 text-xs">
              <p className="font-medium text-foreground">
                {item.customerName}{" "}
                <span aria-hidden="true" className="text-muted-foreground/60">
                  ·
                </span>{" "}
                <span className="font-normal text-muted-foreground">
                  {item.location}
                </span>
              </p>

              <Link
                href={item.href}
                className="mt-1 inline-flex items-center gap-1 font-medium text-primary underline-offset-4 hover:underline"
              >
                <span>
                  {item.remedyName} ({item.problemTag})
                </span>
                <ArrowRight className="h-3 w-3 shrink-0" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

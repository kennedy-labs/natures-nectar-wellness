"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Grid2x2,
  HelpCircle,
  Home,
  Info,
  Leaf,
  Menu,
  MessageCircle,
  Package,
  ShoppingBag,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type MobileNavDrawerProps = {
  whatsappUrl: string | null;
};

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/products", label: "Remedies", icon: ShoppingBag },
  { href: "/categories", label: "Categories", icon: Grid2x2 },
  { href: "/about", label: "About Us", icon: Info },
  { href: "/faq", label: "FAQ", icon: HelpCircle },
  { href: "/orders", label: "Orders & Tracking", icon: Package },
] as const;

export function MobileNavDrawer({ whatsappUrl }: MobileNavDrawerProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          type="button"
          size="icon"
          variant="ghost"
          className="h-9 w-9 shrink-0 md:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="flex w-[85vw] max-w-xs flex-col border-border bg-background px-5 py-6"
      >
        <SheetHeader className="border-b border-border pb-4 text-left">
          <SheetTitle className="flex items-center gap-2 font-display text-lg font-medium">
            <Leaf className="h-4 w-4 text-primary" />
            <span>Nature&apos;s Nectar</span>
          </SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">
            Mitishamba Safi · Kenyan Herbal Care
          </SheetDescription>
        </SheetHeader>

        <nav
          aria-label="Mobile navigation"
          className="mt-4 flex flex-1 flex-col divide-y divide-border/60"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center gap-3 px-1 text-[15px] font-medium text-foreground transition-colors hover:text-primary"
            >
              <item.icon className="h-4 w-4 text-primary" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        {whatsappUrl ? (
          <div className="border-t border-border pt-4 pb-[max(0.25rem,env(safe-area-inset-bottom))]">
            <Button asChild variant="outline" className="min-h-11 w-full">
              <a
                href={whatsappUrl}
                rel="noopener noreferrer"
                target="_blank"
                onClick={() => setOpen(false)}
              >
                <MessageCircle className="h-4 w-4 text-primary" />
                Chat on WhatsApp
              </a>
            </Button>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}

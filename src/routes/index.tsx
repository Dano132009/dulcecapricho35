import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { Hero } from "@/components/landing/Hero";
import { ProblemSolution } from "@/components/landing/ProblemSolution";
import { Catalog } from "@/components/landing/Catalog";
import { SocialProof } from "@/components/landing/SocialProof";
import { Faq } from "@/components/landing/Faq";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { QuoteDialog } from "@/components/landing/QuoteDialog";
import type { ProductId } from "@/lib/bakery";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dulces Caprichos | Pastelería con pan fresco y pasteles" },
      {
        name: "description",
        content:
          "Pan tradicional desde $0.15, pasteles para cumpleaños y empanadas recién hechas. Cotiza tu pedido en Dulces Caprichos.",
      },
      { property: "og:title", content: "Dulces Caprichos | Pastelería" },
      {
        property: "og:description",
        content: "Si somos lo que comemos somos toda una delicia. Postres frescos y recién elaborados.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [product, setProduct] = useState<ProductId>("pan");
  const [item, setItem] = useState<string | undefined>();

  const openQuote = (p: ProductId = "pan", itemName?: string) => {
    setProduct(p);
    setItem(itemName);
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader onQuote={() => openQuote()} />
      <main>
        <Hero onQuote={() => openQuote()} />
        <ProblemSolution />
        <Catalog onQuote={openQuote} />
        <SocialProof />
        <Faq />
      </main>
      <SiteFooter onQuote={() => openQuote()} />
      <QuoteDialog
        open={quoteOpen}
        onOpenChange={setQuoteOpen}
        initialProduct={product}
        initialItem={item}
      />
    </div>
  );
}

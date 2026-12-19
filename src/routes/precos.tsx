import { createFileRoute } from "@tanstack/react-router";

import { PriceTable } from "@/components/price-table";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const title = "Preços | Lava Jato e Estética Automotiva G.S";
const description =
  "Lavagem a partir de R$60 para carros pequenos, R$70 para médios e R$80 para grandes, em Montes Claros, MG.";

export const Route = createFileRoute("/precos")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrecosPage,
});

function PrecosPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <PriceTable headingLevel="h1" />
      </main>
      <SiteFooter />
    </div>
  );
}

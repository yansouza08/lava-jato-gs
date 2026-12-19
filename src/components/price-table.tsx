import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PRICE_NOTE, priceTiers, whatsappLink } from "@/lib/business";

export function PriceTable({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return (
    <section id="precos" className="scroll-mt-28 px-4 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Preços</p>
        <Heading className="mt-2 font-display text-4xl font-bold uppercase italic sm:text-5xl">
          Lavagem por porte do veículo
        </Heading>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {priceTiers.map((tier, i) => (
            <article
              key={tier.title}
              className={`relative flex flex-col rounded-2xl border bg-card p-7 ${
                i === 1 ? "border-primary shadow-glow" : "border-border"
              }`}
            >
              <h3 className="font-display text-2xl font-bold uppercase">{tier.title}</h3>
              <p className="mt-1 text-muted-foreground">{tier.example}</p>
              <p className="mt-6 font-display text-6xl font-bold italic text-gradient-primary">
                {tier.price}
              </p>
              <p className="mt-5 text-sm text-muted-foreground">{PRICE_NOTE}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-border bg-muted p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-2xl font-bold uppercase">Lavagem completa</p>
            <p className="text-muted-foreground">Valor a combinar. Chame no WhatsApp e peça o seu.</p>
          </div>
          <Button asChild variant="glow" size="xl" className="shrink-0">
            <a
              href={whatsappLink("Olá! Gostaria de saber o valor da lavagem completa.")}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle />
              Pedir valor
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

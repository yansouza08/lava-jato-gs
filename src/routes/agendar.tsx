import { createFileRoute } from "@tanstack/react-router";

import { BookingForm } from "@/components/booking-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const title = "Agendar lavagem | Lava Jato e Estética Automotiva G.S";
const description =
  "Escolha o serviço, o dia e o horário da sua lavagem em Montes Claros e envie o pedido pelo WhatsApp.";

export const Route = createFileRoute("/agendar")({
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
  component: AgendarPage,
});

function AgendarPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Agendamento
          </p>
          <h1 className="mt-2 font-display text-5xl font-bold uppercase italic sm:text-6xl">
            Agende sua lavagem
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Escolha o serviço, o dia e o horário. Leva menos de um minuto.
          </p>
          <div className="mt-8">
            <BookingForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

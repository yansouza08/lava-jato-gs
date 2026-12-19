import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarCheck, Clock, CreditCard, MapPin, MessageCircle, Phone, Star } from "lucide-react";

import heroPoster from "@/assets/carro-lavado-capa.jpg.asset.json";
import heroVideo from "@/assets/carro-lavado.mp4.asset.json";
import fachada from "@/assets/fachada.png.asset.json";
import lavagemMotor from "@/assets/lavagem-motor.jpg.asset.json";
import picapeCinza from "@/assets/picape-cinza.jpg.asset.json";
import sedanBranco from "@/assets/sedan-branco.jpg.asset.json";
import { PriceTable } from "@/components/price-table";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import {
  business,
  mapsLink,
  openingHoursDisplay,
  reviews,
  services,
  whatsappLink,
} from "@/lib/business";

const title = "Lava Jato e Estética Automotiva G.S | Montes Claros, MG";
const description =
  "Lavagem simples a partir de R$60 e lavagem completa em Montes Claros. Nota 5,0 no Google. Agende pelo WhatsApp.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

const gallery = [
  { src: sedanBranco.url, alt: "Sedan branco limpo e brilhando após a lavagem" },
  { src: picapeCinza.url, alt: "Picape cinza recém-lavada no lava jato" },
  { src: lavagemMotor.url, alt: "Equipe fazendo a limpeza do motor de dois carros" },
];

function Stars() {
  return (
    <span className="flex gap-0.5 text-primary" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="size-4 fill-current" />
      ))}
    </span>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        {/* Início: vídeo + frase */}
        <section className="relative isolate overflow-hidden">
          <div className="mx-auto grid min-h-[calc(100svh-6.5rem)] max-w-6xl items-center gap-10 px-4 py-14 lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_auto] lg:py-16">
            <div className="absolute inset-0 -z-10 lg:static lg:z-0 lg:order-2 lg:h-[min(76vh,720px)] lg:aspect-[5/9] lg:overflow-hidden lg:rounded-3xl lg:border lg:border-border lg:shadow-glow">
              <video
                className="size-full object-cover"
                src={heroVideo.url}
                poster={heroPoster.url}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Vídeo de um carro vermelho brilhando depois da lavagem"
              />
              <div className="absolute inset-0 bg-linear-to-t from-background via-background/75 to-background/35 lg:hidden" />
            </div>
            <div className="relative">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1.5 text-sm backdrop-blur-sm">
                <Stars />
                <span className="font-semibold">{business.rating}</span>
                <span className="text-muted-foreground">
                  · {business.reviewCount} avaliações no Google
                </span>
              </p>
              <h1 className="mt-5 font-display text-6xl leading-[0.92] font-extrabold uppercase italic sm:text-7xl lg:text-8xl">
                Seu carro com <span className="text-gradient-primary">brilho de novo</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                Lava jato e estética automotiva em {business.city}. Serviço rápido, feito com
                capricho.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="glow" size="xl">
                  <a href={whatsappLink()} target="_blank" rel="noreferrer">
                    <MessageCircle />
                    Agendar pelo WhatsApp
                  </a>
                </Button>
                <Button asChild variant="glass" size="xl">
                  <Link to="/agendar">
                    <CalendarCheck />
                    Escolher dia e horário
                  </Link>
                </Button>
                <Button asChild variant="glass" size="xl">
                  <Link to="/precos">Ver preços</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Serviços */}
        <section id="servicos" className="scroll-mt-28 border-t border-border px-4 py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Nossos serviços
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase italic sm:text-5xl">
              Do jeito que seu carro precisa
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="rounded-2xl border border-border bg-card p-7 transition-colors hover:border-primary"
                >
                  <h3 className="font-display text-3xl font-bold uppercase">{service.title}</h3>
                  <p className="mt-2 font-display text-4xl font-bold italic text-gradient-primary">
                    {service.price}
                  </p>
                  <p className="mt-4 text-muted-foreground">{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="border-t border-border">
          <PriceTable />
        </div>

        {/* Fotos */}
        <section className="border-t border-border px-4 py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Nosso trabalho
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase italic sm:text-5xl">
              Carros que passaram por aqui
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {gallery.map((photo) => (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aspect-[3/4] w-full rounded-2xl border border-border object-cover"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Avaliações */}
        <section id="avaliacoes" className="scroll-mt-28 border-t border-border px-4 py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Avaliações no Google
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase italic sm:text-5xl">
              Nota {business.rating} de quem já lavou aqui
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {reviews.map((review) => (
                <figure key={review.author} className="rounded-2xl border border-border bg-card p-6">
                  <Stars />
                  <blockquote className="mt-4 text-lg">“{review.text}”</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-muted-foreground">
                    {review.author}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="scroll-mt-28 border-t border-border px-4 py-20">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Contato
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase italic sm:text-5xl">
                Venha nos visitar
              </h2>
              <ul className="mt-8 space-y-5">
                <li className="flex gap-4">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="font-semibold">Endereço</p>
                    <p className="text-muted-foreground">{business.address}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Phone className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="font-semibold">Telefone</p>
                    <a href={business.phoneHref} className="text-muted-foreground hover:text-primary">
                      {business.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Clock className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="font-semibold">Horário de funcionamento</p>
                    <dl className="text-muted-foreground">
                      {openingHoursDisplay.map((row) => (
                        <div key={row.days} className="flex gap-2">
                          <dt>{row.days}:</dt>
                          <dd>{row.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </li>
                <li className="flex gap-4">
                  <CreditCard className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div className="min-w-0">
                    <p className="font-semibold">Formas de pagamento</p>
                    <p className="text-muted-foreground">{business.payments.join(" · ")}</p>
                  </div>
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="glow" size="xl">
                  <a href={whatsappLink()} target="_blank" rel="noreferrer">
                    <MessageCircle />
                    Chamar no WhatsApp
                  </a>
                </Button>
                <Button asChild variant="glass" size="xl">
                  <a href={mapsLink} target="_blank" rel="noreferrer">
                    <MapPin />
                    Como chegar
                  </a>
                </Button>
              </div>
            </div>
            <img
              src={fachada.url}
              alt="Fachada do Lava Jato G.S, com o muro pintado com a logo"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-2xl border border-border object-cover"
            />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

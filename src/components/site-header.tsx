import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import logo from "@/assets/logo-gs.png.asset.json";
import { Button } from "@/components/ui/button";
import { business, whatsappLink } from "@/lib/business";

const linkClass =
  "shrink-0 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-primary";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img
            src={logo.url}
            alt={`Logo ${business.shortName}`}
            width={44}
            height={44}
            className="size-11 shrink-0 rounded-full"
          />
          <span className="truncate font-display text-xl font-bold uppercase italic tracking-wide">
            Lava Jato <span className="text-primary">G.S</span>
          </span>
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          <HeaderLinks />
        </nav>
        <Button asChild variant="glow" className="shrink-0 rounded-full">
          <a href={whatsappLink()} target="_blank" rel="noreferrer">
            <MessageCircle />
            Agendar
          </a>
        </Button>
      </div>
      <nav
        aria-label="Principal (celular)"
        className="flex gap-1 overflow-x-auto border-t border-border px-3 py-1.5 md:hidden"
      >
        <HeaderLinks />
      </nav>
    </header>
  );
}

function HeaderLinks() {
  return (
    <>
      <Link to="/" activeOptions={{ exact: true, includeHash: true }} className={linkClass}>
        Início
      </Link>
      <Link to="/" hash="servicos" activeOptions={{ includeHash: true }} className={linkClass}>
        Serviços
      </Link>
      <Link to="/precos" className={linkClass}>
        Preços
      </Link>
      <Link to="/" hash="avaliacoes" activeOptions={{ includeHash: true }} className={linkClass}>
        Avaliações
      </Link>
      <Link to="/" hash="contato" activeOptions={{ includeHash: true }} className={linkClass}>
        Contato
      </Link>
    </>
  );
}

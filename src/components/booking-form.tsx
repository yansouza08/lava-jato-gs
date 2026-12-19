import { useEffect, useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  bookingPrice,
  buildBookingMessage,
  hoursForDate,
  validateBooking,
  type Booking,
} from "@/lib/booking";
import {
  openingHoursDisplay,
  PRICE_NOTE,
  priceTiers,
  services,
  whatsappLink,
} from "@/lib/business";

function localToday() {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

const optionClass =
  "flex cursor-pointer flex-col rounded-xl border border-border bg-muted p-4 transition-colors has-checked:border-primary has-checked:bg-primary/10 has-focus-visible:ring-2 has-focus-visible:ring-ring";

export function BookingForm() {
  const [booking, setBooking] = useState<Booking>({
    name: "",
    service: services[0].title,
    tier: priceTiers[0].title,
    car: "",
    date: "",
    time: "",
  });
  const [minDate, setMinDate] = useState<string>();
  const [error, setError] = useState<string | null>(null);

  // A data de hoje depende do aparelho do cliente, então só é lida no navegador.
  useEffect(() => setMinDate(localToday()), []);

  const set = (patch: Partial<Booking>) => {
    setBooking((prev) => ({ ...prev, ...patch }));
    setError(null);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const problem = validateBooking(booking, localToday());
    if (problem) {
      setError(problem);
      return;
    }
    window.open(whatsappLink(buildBookingMessage(booking)), "_blank", "noopener,noreferrer");
  };

  const dayHours = booking.date ? hoursForDate(booking.date) : null;
  const price = bookingPrice(booking.service, booking.tier);
  const pricedBySize = services.find((s) => s.title === booking.service)?.pricedBySize ?? false;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-8 rounded-2xl border border-border bg-card p-6 sm:p-8"
    >
      <fieldset>
        <legend className="font-display text-2xl font-bold uppercase">1. Serviço</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {services.map((service) => (
            <label key={service.title} className={optionClass}>
              <input
                type="radio"
                name="servico"
                className="sr-only"
                checked={booking.service === service.title}
                onChange={() => set({ service: service.title })}
              />
              <span className="font-semibold">{service.title}</span>
              <span className="text-sm text-muted-foreground">{service.price}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-2xl font-bold uppercase">2. Seu veículo</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {priceTiers.map((tier) => (
            <label key={tier.title} className={optionClass}>
              <input
                type="radio"
                name="porte"
                className="sr-only"
                checked={booking.tier === tier.title}
                onChange={() => set({ tier: tier.title })}
              />
              <span className="font-semibold">{tier.title}</span>
              <span className="text-sm text-muted-foreground">{tier.example}</span>
            </label>
          ))}
        </div>
        <div className="mt-4 space-y-2">
          <Label htmlFor="carro">Modelo do carro (opcional)</Label>
          <Input
            id="carro"
            value={booking.car}
            maxLength={60}
            onChange={(e) => set({ car: e.target.value })}
            placeholder="Ex.: Onix, Compass, Hilux"
          />
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-2xl font-bold uppercase">3. Dia e horário</legend>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="dia">Dia</Label>
            <Input
              id="dia"
              type="date"
              min={minDate}
              value={booking.date}
              onChange={(e) => set({ date: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="horario">Horário</Label>
            <Input
              id="horario"
              type="time"
              {...(dayHours ? { min: dayHours.open, max: dayHours.close } : {})}
              value={booking.time}
              onChange={(e) => set({ time: e.target.value })}
            />
          </div>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          {openingHoursDisplay.map((row) => `${row.days}: ${row.hours}`).join(" · ")}
        </p>
      </fieldset>

      <div className="space-y-2">
        <Label htmlFor="nome">Seu nome</Label>
        <Input
          id="nome"
          value={booking.name}
          maxLength={80}
          autoComplete="name"
          onChange={(e) => set({ name: e.target.value })}
        />
      </div>

      <div className="rounded-xl border border-border bg-muted p-5">
        <p className="text-sm text-muted-foreground">Valor</p>
        <p
          data-testid="valor"
          className="font-display text-4xl font-bold italic text-gradient-primary"
        >
          {price}
        </p>
        {pricedBySize && <p className="mt-1 text-sm text-muted-foreground">{PRICE_NOTE}</p>}
      </div>

      {error && (
        <p role="alert" className="font-medium text-destructive">
          {error}
        </p>
      )}

      <div>
        <Button type="submit" variant="glow" size="xl" className="w-full sm:w-auto">
          <MessageCircle />
          Enviar pedido pelo WhatsApp
        </Button>
        <p className="mt-3 text-sm text-muted-foreground">
          O pedido abre no seu WhatsApp já preenchido. O horário fica garantido quando a equipe
          confirmar.
        </p>
      </div>
    </form>
  );
}

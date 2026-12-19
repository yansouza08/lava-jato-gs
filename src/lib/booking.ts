import { openingHours, priceTiers, services } from "./business";

export type Booking = {
  name: string;
  service: string;
  tier: string;
  car: string;
  date: string; // AAAA-MM-DD
  time: string; // HH:MM
};

export function formatDateBr(iso: string) {
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return iso;
  return `${day}/${month}/${year}`;
}

/** Valor mostrado ao cliente: por porte na lavagem simples, a combinar na completa. */
export function bookingPrice(serviceTitle: string, tierTitle: string) {
  const service = services.find((s) => s.title === serviceTitle);
  if (!service) return "";
  if (!service.pricedBySize) return service.price;
  return priceTiers.find((t) => t.title === tierTitle)?.price ?? service.price;
}

/** Devolve a mensagem de erro, ou null quando o pedido pode ser enviado. */
export function validateBooking(booking: Booking, today: string) {
  if (!booking.name.trim()) return "Informe o seu nome.";
  if (!booking.date) return "Escolha o dia.";
  if (booking.date < today) return "Escolha um dia a partir de hoje.";
  if (!booking.time) return "Escolha o horário.";
  const hours = hoursForDate(booking.date);
  if (!hours) return "Não abrimos nesse dia. Escolha outro dia.";
  if (booking.time < hours.open || booking.time >= hours.close) {
    return `Nesse dia atendemos das ${hours.open} às ${hours.close}. Escolha outro horário.`;
  }
  return null;
}

/** Funcionamento do dia escolhido, ou null quando o lava jato está fechado. */
export function hoursForDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return null;
  return openingHours[new Date(year, month - 1, day).getDay()] ?? null;
}

export function buildBookingMessage(booking: Booking) {
  const car = booking.car.trim();
  return [
    "Olá! Gostaria de agendar uma lavagem.",
    "",
    `Nome: ${booking.name.trim()}`,
    `Serviço: ${booking.service}`,
    `Veículo: ${booking.tier}${car ? ` (${car})` : ""}`,
    `Data: ${formatDateBr(booking.date)} às ${booking.time}`,
    `Valor: ${bookingPrice(booking.service, booking.tier)}`,
  ].join("\n");
}

import { describe, expect, it } from "vitest";

import { bookingPrice, buildBookingMessage, validateBooking, type Booking } from "@/lib/booking";

const base: Booking = {
  name: "Maria",
  service: "Lavagem simples",
  tier: "Carros médios",
  car: "Compass",
  date: "2026-12-21",
  time: "09:30",
};

describe("agendamento", () => {
  it("cobra a lavagem simples pelo porte do carro", () => {
    expect(bookingPrice("Lavagem simples", "Carros pequenos")).toBe("R$60,00");
    expect(bookingPrice("Lavagem simples", "Carros médios")).toBe("R$70,00");
    expect(bookingPrice("Lavagem simples", "Carros grandes")).toBe("R$80,00");
  });

  it("deixa a lavagem completa com valor a combinar", () => {
    expect(bookingPrice("Lavagem completa", "Carros grandes")).toBe("Valor a combinar");
  });

  it("não aceita dia que já passou nem pedido sem nome ou horário", () => {
    expect(validateBooking(base, "2026-12-19")).toBeNull();
    expect(validateBooking({ ...base, date: "2026-12-18" }, "2026-12-19")).not.toBeNull();
    expect(validateBooking({ ...base, name: " " }, "2026-12-19")).not.toBeNull();
    expect(validateBooking({ ...base, time: "" }, "2026-12-19")).not.toBeNull();
  });

  it("só aceita dia e horário de funcionamento", () => {
    const today = "2026-12-19";
    // segunda a sexta, 08:00–18:00
    expect(validateBooking({ ...base, time: "17:30" }, today)).toBeNull();
    expect(validateBooking({ ...base, time: "07:30" }, today)).not.toBeNull();
    expect(validateBooking({ ...base, time: "18:00" }, today)).not.toBeNull();
    // sábado, 08:00–13:00
    expect(validateBooking({ ...base, date: "2026-12-19", time: "10:00" }, today)).toBeNull();
    expect(validateBooking({ ...base, date: "2026-12-19", time: "14:00" }, today)).not.toBeNull();
    // domingo fechado
    expect(validateBooking({ ...base, date: "2026-12-20", time: "10:00" }, today)).not.toBeNull();
  });

  it("monta a mensagem com dia, horário e valor", () => {
    const message = buildBookingMessage(base);
    expect(message).toContain("Data: 21/12/2026 às 09:30");
    expect(message).toContain("Veículo: Carros médios (Compass)");
    expect(message).toContain("Valor: R$70,00");
  });
});

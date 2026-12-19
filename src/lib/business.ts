export const business = {
  name: "Lava Jato e Estética Automotiva G.S",
  shortName: "Lava Jato G.S",
  city: "Montes Claros, MG",
  address: "R. Espírito Santo, 910 - Esplanada, Montes Claros - MG, 39401-452",
  phoneDisplay: "(38) 99829-0724",
  phoneHref: "tel:+5538998290724",
  rating: "5,0",
  reviewCount: 39,
  payments: ["Pix", "Dinheiro", "Cartão de crédito", "Cartão de débito", "Aproximação (NFC)"],
} as const;

const WHATSAPP_NUMBER = "5538998290724";

export function whatsappLink(message = "Olá! Gostaria de agendar uma lavagem.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${business.name}, ${business.address}`,
)}`;

export const PRICE_NOTE = "Preço sujeito a reajuste de acordo com a avaliação do veículo.";

export const services = [
  {
    title: "Lavagem simples",
    price: "A partir de R$60",
    pricedBySize: true,
    description: "Lavagem externa caprichada para o dia a dia do seu carro.",
  },
  {
    title: "Lavagem completa",
    price: "Valor a combinar",
    pricedBySize: false,
    description: "Cuidado por dentro e por fora, com o valor definido conforme o veículo.",
  },
] as const;

export const priceTiers = [
  { title: "Carros pequenos", example: "Ex.: populares", price: "R$60,00" },
  { title: "Carros médios", example: "Ex.: SUV", price: "R$70,00" },
  { title: "Carros grandes", example: "Ex.: caminhonetes", price: "R$80,00" },
] as const;

export const reviews = [
  { author: "Jorge Dourado", text: "Muito bom ótimo serviço da galera meu carro ficou u luxo" },
  {
    author: "Ricardo Stéphano Filho",
    text: "Excelente lugar, serviço rápido e o melhor de tudo com qualidade.",
  },
  {
    author: "gilberto ferreira",
    text: "Excelente no atendimento e os serviços são de ótima qualidade!",
  },
] as const;

/** Funcionamento por dia da semana (0 = domingo); null = fechado. */
export const openingHours = [
  null,
  { open: "08:00", close: "18:00" },
  { open: "08:00", close: "18:00" },
  { open: "08:00", close: "18:00" },
  { open: "08:00", close: "18:00" },
  { open: "08:00", close: "18:00" },
  { open: "08:00", close: "13:00" },
] as const;

export const openingHoursDisplay = [
  { days: "Segunda a sexta", hours: "08:00–18:00" },
  { days: "Sábado", hours: "08:00–13:00" },
  { days: "Domingo", hours: "Fechado" },
] as const;

/** Datos de negocio de Dulces Caprichos usados en toda la página. */
export const BUSINESS = {
  name: "Dulces Caprichos",
  slogan: "Si somos lo que comemos somos toda una delicia",
  address: "Gran Colombia y Estévez de Toral",
  // Reemplazar por el número real (formato internacional sin "+").
  whatsappNumber: "593999999999",
  instagramUrl: "https://instagram.com/dulcescaprichos",
} as const;

export const PAN_PRICE_FROM = 0.15;

export type ProductId = "pan" | "pasteles" | "empanadas";

export const QUOTE_PRODUCTS: { id: ProductId; label: string }[] = [
  { id: "pan", label: "Pan tradicional" },
  { id: "pasteles", label: "Pasteles" },
  { id: "empanadas", label: "Empanadas" },
];

export function formatUSD(value: number) {
  return `$${value.toFixed(2)}`;
}

/** Estimado "desde" para pan tradicional; otros productos se cotizan a medida. */
export function estimateFrom(product: ProductId, quantity: number): number | null {
  if (product !== "pan") return null;
  const qty = Math.max(0, Math.floor(quantity || 0));
  return Math.round(qty * PAN_PRICE_FROM * 100) / 100;
}

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

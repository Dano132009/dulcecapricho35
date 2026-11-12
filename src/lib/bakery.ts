import panYucaImg from "@/assets/pan-de-yuca.jpg";
import panQuesoImg from "@/assets/pan-de-queso.jpg";
import panSanducheImg from "@/assets/pan-de-sanduche.jpg";
import panImg from "@/assets/pan-tradicional.jpg";
import pastelesImg from "@/assets/pasteles.jpg";
import tortaChocolateImg from "@/assets/torta-chocolate.jpg";
import tortaTresLechesImg from "@/assets/torta-tres-leches.jpg";
import tortasHeladasImg from "@/assets/tortas-heladas.jpg";
import empanadasImg from "@/assets/empanadas.jpg";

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

/** Un producto de la carta. `priceFrom` solo si el precio fue confirmado por el negocio. */
export type MenuItem = {
  id: string;
  name: string;
  text: string;
  tag: string;
  category: ProductId;
  img: string;
  alt: string;
  priceFrom?: number;
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "pan-tradicional",
    name: "Pan tradicional",
    text: "Fresco, suave y económico. Horneado cada mañana.",
    tag: "Desde $0.15",
    category: "pan",
    img: panImg,
    alt: "Canasta con pan tradicional recién horneado",
    priceFrom: PAN_PRICE_FROM,
  },
  {
    id: "pan-yuca",
    name: "Pan de yuca",
    text: "Crujiente por fuera y suavecito por dentro, con queso de verdad.",
    tag: "Recién horneado",
    category: "pan",
    img: panYucaImg,
    alt: "Canasta de pan de yuca dorado recién horneado",
  },
  {
    id: "pan-queso",
    name: "Pan de queso",
    text: "Esponjoso, con queso derretido en el centro.",
    tag: "Recién horneado",
    category: "pan",
    img: panQuesoImg,
    alt: "Plato de pan de queso dorado con queso derretido",
  },
  {
    id: "pan-sanduche",
    name: "Pan de sánduche",
    text: "Miga suave y esponjosa, ideal para el desayuno y las once.",
    tag: "Por encargo",
    category: "pan",
    img: panSanducheImg,
    alt: "Hogazas de pan de sánduche rebanado",
  },
  {
    id: "torta-cumpleanos",
    name: "Torta de cumpleaños",
    text: "Diseñada a tu gusto para cumpleaños y celebraciones.",
    tag: "Por encargo",
    category: "pasteles",
    img: pastelesImg,
    alt: "Pastel de cumpleaños rosado con fresas y velas",
  },
  {
    id: "torta-chocolate",
    name: "Torta de chocolate",
    text: "Bizcocho húmedo bañado en ganache de chocolate.",
    tag: "Por encargo",
    category: "pasteles",
    img: tortaChocolateImg,
    alt: "Torta de chocolate con ganache y fresas",
  },
  {
    id: "torta-tres-leches",
    name: "Torta de tres leches",
    text: "Esponja bañada en tres leches con crema y canela.",
    tag: "Por encargo",
    category: "pasteles",
    img: tortaTresLechesImg,
    alt: "Rebanada de torta de tres leches con crema y canela",
  },
  {
    id: "tortas-heladas",
    name: "Tortas heladas",
    text: "Rellenas de helado, frescas y perfectas para compartir.",
    tag: "Por encargo",
    category: "pasteles",
    img: tortasHeladasImg,
    alt: "Tortas heladas de vainilla y chocolate rebanadas",
  },
  {
    id: "empanadas",
    name: "Empanadas",
    text: "Recién hechas, sabrosas y a buen precio.",
    tag: "Recién hechas",
    category: "empanadas",
    img: empanadasImg,
    alt: "Plato de empanadas doradas recién horneadas",
  },
];

export function findMenuItem(name?: string) {
  return name ? MENU_ITEMS.find((item) => item.name === name) : undefined;
}

export function formatUSD(value: number) {
  return `$${value.toFixed(2)}`;
}

/** Estimado "desde" para pan tradicional; otros productos se cotizan a medida. */
export function estimateFrom(product: ProductId, quantity: number): number | null {
  if (product !== "pan") return null;
  const qty = Math.max(0, Math.floor(quantity || 0));
  return Math.round(qty * PAN_PRICE_FROM * 100) / 100;
}

/**
 * Estimado para una selección del cotizador. Si el producto del menú no tiene
 * precio confirmado, devuelve null (se cotiza a medida).
 */
export function estimateFor(
  selection: { product: ProductId; item?: string | undefined },
  quantity: number,
): number | null {
  const menuItem = findMenuItem(selection.item);
  if (menuItem) {
    if (menuItem.priceFrom === undefined) return null;
    const qty = Math.max(0, Math.floor(quantity || 0));
    return Math.round(qty * menuItem.priceFrom * 100) / 100;
  }
  return estimateFrom(selection.product, quantity);
}

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

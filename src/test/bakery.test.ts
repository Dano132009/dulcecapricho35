import { describe, expect, it } from "vitest";
import {
  MENU_ITEMS,
  PAN_PRICE_FROM,
  QUOTE_PRODUCTS,
  estimateFor,
  estimateFrom,
} from "@/lib/bakery";

describe("cotizador", () => {
  it("el pan tradicional cuesta desde $0.15 la unidad", () => {
    expect(PAN_PRICE_FROM).toBe(0.15);
    expect(estimateFrom("pan", 10)).toBe(1.5);
  });

  it("pasteles y empanadas se cotizan a medida (sin precio fijo)", () => {
    expect(estimateFrom("pasteles", 2)).toBeNull();
    expect(estimateFrom("empanadas", 12)).toBeNull();
  });

  it("solo el pan tradicional tiene precio confirmado en la carta", () => {
    const conPrecio = MENU_ITEMS.filter((i) => i.priceFrom !== undefined).map((i) => i.name);
    expect(conPrecio).toEqual(["Pan tradicional"]);
  });

  it("un pan de yuca o una torta no muestran un precio inventado", () => {
    expect(estimateFor({ product: "pan", item: "Pan de yuca" }, 10)).toBeNull();
    expect(estimateFor({ product: "pasteles", item: "Torta de chocolate" }, 2)).toBeNull();
    expect(estimateFor({ product: "pan", item: "Pan tradicional" }, 10)).toBe(1.5);
  });

  it("cada producto de la carta se puede cotizar", () => {
    const categorias = QUOTE_PRODUCTS.map((p) => p.id);
    for (const item of MENU_ITEMS) {
      expect(categorias).toContain(item.category);
    }
  });
});

describe("carta", () => {
  it("tiene al menos cuatro panes y cuatro pasteles", () => {
    expect(MENU_ITEMS.filter((i) => i.category === "pan")).toHaveLength(4);
    expect(MENU_ITEMS.filter((i) => i.category === "pasteles")).toHaveLength(4);
  });

  it("no repite nombres ni ids", () => {
    const nombres = MENU_ITEMS.map((i) => i.name);
    const ids = MENU_ITEMS.map((i) => i.id);
    expect(new Set(nombres).size).toBe(nombres.length);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

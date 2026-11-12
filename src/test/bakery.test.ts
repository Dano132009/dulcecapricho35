import { describe, expect, it } from "vitest";
import { estimateFrom, PAN_PRICE_FROM } from "@/lib/bakery";

describe("cotizador", () => {
  it("el pan tradicional cuesta desde $0.15 la unidad", () => {
    expect(PAN_PRICE_FROM).toBe(0.15);
    expect(estimateFrom("pan", 10)).toBe(1.5);
  });

  it("pasteles y empanadas se cotizan a medida (sin precio fijo)", () => {
    expect(estimateFrom("pasteles", 2)).toBeNull();
    expect(estimateFrom("empanadas", 12)).toBeNull();
  });
});

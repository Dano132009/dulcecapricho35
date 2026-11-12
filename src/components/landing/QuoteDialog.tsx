import { useEffect, useState } from "react";
import { CalendarHeart, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  QUOTE_PRODUCTS,
  estimateFor,
  formatUSD,
  whatsappLink,
  type ProductId,
} from "@/lib/bakery";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialProduct?: ProductId;
  initialItem?: string | undefined;
};

export function QuoteDialog({
  open,
  onOpenChange,
  initialProduct = "pan",
  initialItem,
}: Props) {
  const [product, setProduct] = useState<ProductId>(initialProduct);
  const [item, setItem] = useState<string | undefined>(initialItem);
  const [quantity, setQuantity] = useState(10);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (open) {
      setProduct(initialProduct);
      setItem(initialItem);
    }
  }, [open, initialProduct, initialItem]);

  const estimate = estimateFor({ product, item }, quantity);
  const productLabel = item ?? QUOTE_PRODUCTS.find((p) => p.id === product)?.label ?? "";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      `¡Hola Dulces Caprichos! Quisiera cotizar:`,
      `• Producto: ${productLabel}`,
      `• Cantidad: ${quantity}`,
      date && `• Fecha: ${date}`,
      name && `• Nombre: ${name}`,
      notes && `• Detalles: ${notes}`,
      estimate !== null && `• Estimado: desde ${formatUSD(estimate)}`,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92svh] overflow-y-auto rounded-[2rem] border-border p-7 sm:max-w-lg sm:rounded-[2rem]">
        <DialogHeader>
          <span className="mb-2 grid size-12 place-items-center rounded-2xl bg-secondary text-primary">
            <CalendarHeart className="size-6" />
          </span>
          <DialogTitle className="font-display text-3xl font-semibold text-berry">
            Cotizador de productos
          </DialogTitle>
          <DialogDescription>
            Cuéntanos qué necesitas y te enviamos tu cotización por WhatsApp.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-5">
          {item && (
            <p className="rounded-2xl bg-secondary px-4 py-3 text-sm font-bold text-berry">
              Producto elegido: {item}
            </p>
          )}

          <fieldset>
            <legend className="mb-2 text-sm font-bold text-foreground">Categoría</legend>
            <div className="grid grid-cols-3 gap-2">
              {QUOTE_PRODUCTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={product === p.id}
                  onClick={() => {
                    setProduct(p.id);
                    setItem(undefined);
                  }}
                  className={cn(
                    "rounded-2xl border px-2 py-3 text-sm font-bold transition-colors",
                    product === p.id
                      ? "border-primary bg-secondary text-primary"
                      : "border-border bg-card text-muted-foreground hover:border-primary-glow",
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="q-qty">Cantidad</Label>
              <Input
                id="q-qty"
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="h-11 rounded-xl"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="q-date">Fecha del pedido</Label>
              <Input
                id="q-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="h-11 rounded-xl"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="q-name">Tu nombre</Label>
            <Input
              id="q-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. María"
              className="h-11 rounded-xl"
              maxLength={60}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="q-notes">Detalles (sabor, ocasión, decoración…)</Label>
            <Textarea
              id="q-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ej. Pastel de fresa para 15 personas"
              className="rounded-xl"
              maxLength={400}
            />
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-secondary px-5 py-4">
            <span className="text-sm font-semibold text-secondary-foreground">Estimado</span>
            <span className="font-display text-2xl font-semibold text-berry">
              {estimate !== null ? `desde ${formatUSD(estimate)}` : "A medida"}
            </span>
          </div>

          <Button type="submit" variant="hero" size="xl">
            <Send /> Enviar cotización
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

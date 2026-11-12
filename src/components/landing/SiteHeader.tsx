import { useState } from "react";
import { Cake, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV = [
  { href: "#nosotros", label: "Nosotros" },
  { href: "#productos", label: "Productos" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#preguntas", label: "Preguntas" },
  { href: "#contacto", label: "Contacto" },
];

export function SiteHeader({ onQuote }: { onQuote: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-soft">
            <Cake className="size-5" />
          </span>
          <span className="font-display text-xl font-semibold text-berry">Dulces Caprichos</span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Principal">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="hero" size="sm" className="hidden px-5 sm:inline-flex" onClick={onQuote}>
            Cotizar
          </Button>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-berry hover:bg-secondary md:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background px-5 pb-5 md:hidden" aria-label="Móvil">
          <ul className="flex flex-col py-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-semibold text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            variant="hero"
            className="w-full"
            onClick={() => {
              setOpen(false);
              onQuote();
            }}
          >
            Cotizador de productos
          </Button>
        </nav>
      )}
    </header>
  );
}

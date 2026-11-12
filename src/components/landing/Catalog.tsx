import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import panImg from "@/assets/pan-tradicional.jpg";
import pastelesImg from "@/assets/pasteles.jpg";
import empanadasImg from "@/assets/empanadas.jpg";
import type { ProductId } from "@/lib/bakery";

const PRODUCTS: {
  id: ProductId;
  name: string;
  text: string;
  tag: string;
  img: string;
  alt: string;
}[] = [
  {
    id: "pan",
    name: "Pan tradicional",
    text: "Fresco, suave y económico. Horneado cada mañana.",
    tag: "Desde $0.15",
    img: panImg,
    alt: "Canasta con pan tradicional recién horneado",
  },
  {
    id: "pasteles",
    name: "Pasteles",
    text: "Deliciosos y perfectos para cumpleaños y celebraciones.",
    tag: "Por encargo",
    img: pastelesImg,
    alt: "Pastel de cumpleaños rosado con fresas y velas",
  },
  {
    id: "empanadas",
    name: "Empanadas",
    text: "Recién hechas, sabrosas y a buen precio.",
    tag: "Recién hechas",
    img: empanadasImg,
    alt: "Plato de empanadas doradas recién horneadas",
  },
];

export function Catalog({ onQuote }: { onQuote: (product: ProductId) => void }) {
  return (
    <section id="productos" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Catálogo</p>
            <h2 className="mt-3 text-4xl font-semibold text-berry sm:text-5xl">
              Nuestros favoritos
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Elige tu antojo y cotízalo en segundos. Preparamos todo fresco para ti.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PRODUCTS.map((p) => (
            <article
              key={p.id}
              className="group flex flex-col overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-elegant"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.alt}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-card/90 px-3 py-1 text-xs font-extrabold text-primary shadow-soft backdrop-blur">
                  {p.tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-2xl font-semibold text-berry">{p.name}</h3>
                <p className="mt-2 flex-1 text-muted-foreground">{p.text}</p>
                <Button
                  variant="soft"
                  className="mt-6 self-start"
                  onClick={() => onQuote(p.id)}
                >
                  Cotizar <ArrowRight />
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 rounded-[2rem] border-2 border-dashed border-primary-glow bg-secondary/60 p-7 text-center sm:flex-row sm:text-left">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-card text-primary shadow-soft">
            <ShieldCheck className="size-7" />
          </span>
          <div>
            <p className="font-display text-xl font-semibold text-berry">Garantía de frescura</p>
            <p className="text-muted-foreground">
              Ofrecemos productos frescos y si alguno está en mal estado, lo cambiamos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Calculator, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-pasteleria.jpg";

export function Hero({ onQuote }: { onQuote: () => void }) {
  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <img
        src={heroImg}
        alt="Pastel de fresas con rosas de crema, macarons y pan recién horneado"
        width={1600}
        height={1104}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-hero-fade" />
      <div className="absolute inset-0 -z-10 bg-background/55 md:hidden" />

      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl items-center px-5 py-20">
        <div className="max-w-xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-primary shadow-soft backdrop-blur">
            <Sparkles className="size-3.5" /> Pastelería artesanal
          </span>

          <h1 className="mt-6 text-5xl font-semibold leading-[1.02] text-berry sm:text-6xl lg:text-7xl">
            Dulces <span className="italic text-gradient-primary">Caprichos</span>
          </h1>

          <p className="mt-5 font-display text-2xl italic leading-snug text-secondary-foreground sm:text-3xl">
            “Si somos lo que comemos somos toda una delicia”
          </p>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            Postres y productos de calidad, hechos con cariño para acompañarte en tus momentos más
            especiales.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button variant="hero" size="xl" onClick={onQuote}>
              <Calculator /> Cotizador de productos
            </Button>
            <Button variant="soft" size="xl" asChild>
              <a href="#productos">Ver productos</a>
            </Button>
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <Heart className="size-4 fill-primary text-primary" />
            Pan fresco todos los días · desde $0.15
          </p>
        </div>
      </div>
    </section>
  );
}

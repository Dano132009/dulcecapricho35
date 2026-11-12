import { Quote, Smile, Star, Users, Wheat } from "lucide-react";

const TESTIMONIALS = [
  { name: "María", text: "El pan es muy rico y siempre está fresco." },
  { name: "Carlos", text: "Me gusta la buena atención y los precios económicos." },
];

const METRICS = [
  { icon: Users, value: "100+", label: "Clientes atendidos" },
  { icon: Smile, value: "95%", label: "De satisfacción" },
  { icon: Wheat, value: "Diario", label: "Productos frescos todos los días" },
];

export function SocialProof() {
  return (
    <section id="opiniones" className="relative overflow-hidden bg-secondary py-24">
      <div className="sprinkle-dots absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Opiniones</p>
          <h2 className="mt-3 text-4xl font-semibold text-berry sm:text-5xl">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="relative rounded-[2rem] bg-card p-8 shadow-soft sm:p-10"
            >
              <Quote className="absolute right-8 top-8 size-10 text-accent" aria-hidden />
              <div className="flex gap-1 text-primary" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-primary" />
                ))}
              </div>
              <blockquote className="mt-5 font-display text-2xl leading-snug text-berry">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-gradient-primary font-display text-lg font-semibold text-primary-foreground">
                  {t.name[0]}
                </span>
                <span>
                  <span className="block font-bold text-foreground">{t.name}</span>
                  <span className="text-sm text-muted-foreground">Cliente frecuente</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <dl className="mt-10 grid gap-4 sm:grid-cols-3">
          {METRICS.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex items-center gap-4 rounded-3xl border border-border bg-card/80 p-6 backdrop-blur"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-secondary text-primary">
                <Icon className="size-6" />
              </span>
              <div>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-3xl font-semibold text-gradient-primary">{value}</dd>
                <dd className="text-sm font-semibold text-muted-foreground">{label}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

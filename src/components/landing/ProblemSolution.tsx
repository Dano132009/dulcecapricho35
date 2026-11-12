import { Clock, Frown, PiggyBank, Sparkles, Wheat, Zap, type LucideIcon } from "lucide-react";

type Item = { icon: LucideIcon; title: string; text: string };

const PAINS: Item[] = [
  {
    icon: PiggyBank,
    title: "Precios elevados",
    text: "No encuentras postres a menores precios.",
  },
  {
    icon: Frown,
    title: "Pan duro o frío",
    text: "Te disgusta comprar pan que no está recién hecho.",
  },
  {
    icon: Clock,
    title: "Largas esperas",
    text: "Te frustra esperar mucho tiempo para recibir atención.",
  },
];

const SOLUTIONS: Item[] = [
  { icon: PiggyBank, title: "Precios económicos", text: "Calidad al alcance de todos." },
  { icon: Wheat, title: "Pan fresco y recién hecho", text: "Horneado cada día, siempre calientito." },
  { icon: Zap, title: "Atención rápida y amable", text: "Te atendemos con una sonrisa, sin demoras." },
];

export function ProblemSolution() {
  return (
    <section id="nosotros" className="bg-gradient-blush py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">¿Te ha pasado?</p>
          <h2 className="mt-3 text-4xl font-semibold text-berry sm:text-5xl">
            Sabemos lo que buscas en una pastelería
          </h2>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PAINS.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="rounded-3xl border border-border bg-card/70 p-7 backdrop-blur transition-transform hover:-translate-y-1"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-muted text-muted-foreground">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-foreground">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>

        <div className="relative mt-16 overflow-hidden rounded-[2.5rem] bg-card p-8 shadow-elegant sm:p-12">
          <div className="sprinkle-dots absolute inset-y-0 right-0 w-1/2 opacity-60" aria-hidden />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
                Nuestra solución
              </p>
              <h3 className="mt-3 text-3xl font-semibold text-berry sm:text-4xl">
                En Dulces Caprichos lo resolvemos por ti
              </h3>
              <div className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-gradient-primary px-5 py-4 text-primary-foreground shadow-soft">
                <Sparkles className="size-6 shrink-0" />
                <p className="font-bold leading-snug">
                  Nuestro diferenciador: postres frescos y recién elaborados.
                </p>
              </div>
            </div>

            <ul className="grid gap-4">
              {SOLUTIONS.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-background/80 p-5"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <p className="font-bold text-foreground">{title}</p>
                    <p className="text-sm text-muted-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FAQS = [
  { q: "¿Qué tipo de pan venden?", a: "Pan tradicional, dulce, integral y empanadas." },
  { q: "¿El pan es fresco?", a: "Sí, preparamos pan todos los días." },
  { q: "¿Cuáles son los precios?", a: "Precios económicos y accesibles. Nuestro pan tradicional cuesta desde $0.15." },
  { q: "¿Qué formas de pago aceptan?", a: "Efectivo y transferencias." },
];

export function Faq() {
  return (
    <section id="preguntas" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">Preguntas frecuentes</p>
          <h2 className="mt-3 text-4xl font-semibold text-berry sm:text-5xl">¿Tienes dudas?</h2>
          <p className="mt-4 max-w-sm text-muted-foreground">
            Aquí respondemos lo que más nos preguntan. Si necesitas algo más, escríbenos por WhatsApp.
          </p>
        </div>

        <Accordion type="single" collapsible defaultValue="item-0" className="space-y-3">
          {FAQS.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`item-${i}`}
              className="rounded-2xl border border-border bg-card px-6 shadow-soft data-[state=open]:border-primary-glow"
            >
              <AccordionTrigger className="py-5 text-base font-bold text-foreground hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

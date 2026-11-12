import { Link } from "@tanstack/react-router";
import { Cake, Calculator, Instagram, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BUSINESS, whatsappLink } from "@/lib/bakery";

export function SiteFooter({ onQuote }: { onQuote?: () => void }) {
  return (
    <footer id="contacto" className="bg-berry text-primary-foreground">
      {onQuote && (
        <div className="mx-auto max-w-6xl px-5 pt-20">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-primary p-10 text-center shadow-elegant sm:p-14">
            <div className="sprinkle-dots absolute inset-0 opacity-30" aria-hidden />
            <div className="relative">
              <h2 className="text-4xl font-semibold sm:text-5xl">¿Se te antojó algo dulce?</h2>
              <p className="mx-auto mt-4 max-w-lg text-lg opacity-90">
                Cotiza tu pedido o escríbenos directamente. Te respondemos rápido y con mucho cariño.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button variant="soft" size="xl" onClick={onQuote}>
                  <Calculator /> Cotizador de productos
                </Button>
                <Button variant="whatsapp" size="xl" asChild>
                  <a href={whatsappLink("¡Hola Dulces Caprichos! Quisiera hacer un pedido.")} target="_blank" rel="noreferrer">
                    <MessageCircle /> Escríbenos
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-full bg-primary-foreground/15">
              <Cake className="size-5" />
            </span>
            <span className="font-display text-xl font-semibold">{BUSINESS.name}</span>
          </Link>
          <p className="mt-4 max-w-xs font-display italic opacity-80">“{BUSINESS.slogan}”</p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-70">Visítanos</p>
          <p className="mt-4 flex items-start gap-3">
            <MapPin className="mt-0.5 size-5 shrink-0" />
            <span>{BUSINESS.address}</span>
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-70">Síguenos</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button variant="whatsapp" asChild>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <MessageCircle /> WhatsApp
              </a>
            </Button>
            <Button variant="soft" asChild>
              <a href={BUSINESS.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram">
                <Instagram /> Instagram
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm opacity-80 sm:flex-row">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. Todos los derechos reservados.</p>
          <nav className="flex gap-6" aria-label="Legal">
            <Link to="/privacidad" className="hover:underline">Política de privacidad</Link>
            <Link to="/terminos" className="hover:underline">Términos y condiciones</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

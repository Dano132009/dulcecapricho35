import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/landing/LegalPage";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de privacidad | Dulces Caprichos" },
      { name: "description", content: "Cómo Dulces Caprichos trata los datos que compartes al cotizar o hacer un pedido." },
      { property: "og:title", content: "Política de privacidad | Dulces Caprichos" },
      { property: "og:description", content: "Cómo tratamos los datos que compartes al cotizar o hacer un pedido." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <LegalPage title="Política de privacidad">
      <p>
        En Dulces Caprichos respetamos tu privacidad. Esta página explica qué información recibimos y
        cómo la usamos.
      </p>
      <h2>Información que recibimos</h2>
      <p>
        Solo recibimos los datos que tú nos envías voluntariamente por WhatsApp o Instagram al
        cotizar o hacer un pedido, como tu nombre, el producto deseado y la fecha de entrega.
      </p>
      <h2>Uso de la información</h2>
      <p>Usamos estos datos únicamente para atender tu pedido y responder tus consultas.</p>
      <h2>Contacto</h2>
      <p>Si deseas que eliminemos tu información, escríbenos y lo haremos de inmediato.</p>
    </LegalPage>
  ),
});

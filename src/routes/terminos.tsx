import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/landing/LegalPage";

export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: [
      { title: "Términos y condiciones | Dulces Caprichos" },
      { name: "description", content: "Condiciones de pedidos, pagos y garantía de frescura de Dulces Caprichos." },
      { property: "og:title", content: "Términos y condiciones | Dulces Caprichos" },
      { property: "og:description", content: "Condiciones de pedidos, pagos y garantía de frescura." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <LegalPage title="Términos y condiciones">
      <h2>Cotizaciones</h2>
      <p>
        Los valores del cotizador son referenciales. El precio final se confirma por WhatsApp según
        el producto, la cantidad y los detalles del pedido.
      </p>
      <h2>Formas de pago</h2>
      <p>Aceptamos efectivo y transferencias.</p>
      <h2>Garantía de frescura</h2>
      <p>Ofrecemos productos frescos y si alguno está en mal estado, lo cambiamos.</p>
    </LegalPage>
  ),
});

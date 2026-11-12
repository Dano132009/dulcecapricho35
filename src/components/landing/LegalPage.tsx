import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-blush">
      <main className="mx-auto max-w-3xl px-5 py-16">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">
          <ArrowLeft className="size-4" /> Volver al inicio
        </Link>
        <h1 className="mt-6 text-4xl font-semibold text-berry sm:text-5xl">{title}</h1>
        <div className="mt-8 space-y-5 rounded-[2rem] bg-card p-8 leading-relaxed text-muted-foreground shadow-soft [&_h2]:mt-6 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-berry">
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

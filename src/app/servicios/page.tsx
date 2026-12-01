import type { Metadata } from "next";
import { ClosingBand, Container, PageHero } from "@/components/ui";
import { CheckList, RefMark } from "@/components/cards";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Mantenimiento industrial, instalaciones eléctricas RETIE, obra civil, climatización, protección contra incendio e interventoría en Medellín.",
  alternates: { canonical: "/servicios" },
};

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        crumb="Servicios"
        title="Seis servicios, un solo equipo responsable"
        text="Trabajamos en plantas, bodegas, oficinas y locales. Todos los trabajos empiezan con una visita técnica y terminan con garantía por escrito."
      />

      <section className="py-16 sm:py-20">
        <Container>
          {services.map((s) => (
            <article
              key={s.slug}
              id={s.slug}
              aria-labelledby={`${s.slug}-titulo`}
              className="grid scroll-mt-24 gap-6 border-t-2 border-ink py-10 md:grid-cols-[auto_1fr_1fr] md:gap-10"
            >
              <RefMark letter={s.ref} size="lg" />
              <div>
                <h2 id={`${s.slug}-titulo`} className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
                  {s.title}
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-steel">{s.summary}</p>
              </div>
              <div>
                <h3 className="mb-3 font-semibold">Qué incluye</h3>
                <CheckList items={s.includes} />
              </div>
            </article>
          ))}
        </Container>
      </section>

      <ClosingBand />
    </>
  );
}

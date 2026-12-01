import type { Metadata } from "next";
import { ClosingBand, Container, PageHero } from "@/components/ui";
import { CaseRow } from "@/components/cards";
import { projects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Casos de mantenimiento industrial, instalaciones eléctricas, obra civil y protección contra incendio en Antioquia.",
  alternates: { canonical: "/proyectos" },
};

export default function ProyectosPage() {
  return (
    <>
      <PageHero
        crumb="Proyectos"
        title="Lo que había, lo que hicimos y lo que cambió"
        text="Cada caso muestra el problema del cliente y el resultado medido al terminar. Son casos ficticios creados para esta demostración."
      />

      <section className="py-16 sm:py-20">
        <Container>
          {projects.map((p) => (
            <CaseRow key={p.slug} project={p} detailed />
          ))}
        </Container>
      </section>

      <ClosingBand />
    </>
  );
}

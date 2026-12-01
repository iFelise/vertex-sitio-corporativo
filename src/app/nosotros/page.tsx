import type { Metadata } from "next";
import { ClosingBand, Container, PageHero, SectionTitle } from "@/components/ui";
import { facts, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Empresa",
  description: `Conoce a ${site.name}: cómo trabajamos, nuestras certificaciones y la zona que cubrimos.`,
  alternates: { canonical: "/nosotros" },
};

const commitments = [
  {
    title: "Trabajo seguro",
    text: "Todo el personal está certificado en alturas y espacios confinados, y cada trabajo arranca con su análisis de riesgos.",
  },
  {
    title: "Plazos que se cumplen",
    text: "Cada lunes recibes un informe con fotos del avance, lo pendiente y cualquier riesgo para la fecha de entrega.",
  },
  {
    title: "Precios claros",
    text: "Cotizamos por ítem. Si el alcance cambia, te lo decimos por escrito antes de hacer cualquier trabajo adicional.",
  },
];

const certifications = [
  { name: "RETIE", detail: "Reglamento técnico de instalaciones eléctricas" },
  { name: "Trabajo en alturas", detail: "Resolución 4272 de 2021" },
  { name: "SG-SST", detail: "Sistema de gestión de seguridad y salud en el trabajo" },
  { name: "ISO 9001", detail: "Certificación en proceso" },
];

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        crumb="Empresa"
        title={`Desde ${site.foundedYear} atendiendo lo que no puede esperar`}
        text="Somos ingenieros, técnicos y supervisores. Sabemos que cada hora con la planta parada le cuesta dinero a tu empresa."
      />

      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionTitle title="De taller eléctrico a contratista integral" />
            <div className="mt-5 max-w-prose space-y-4 text-lg leading-relaxed text-steel">
              <p>
                {site.name} empezó como un equipo de mantenimiento eléctrico en {site.city}. Con los años, los mismos
                clientes nos pidieron obra civil, climatización y redes contra incendio.
              </p>
              <p>
                Hoy atendemos empresas medianas y grandes en el {site.coverage} con un solo contacto, procesos
                documentados y un equipo propio que ya conoce sus instalaciones.
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-2 self-start border-2 border-ink">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`flex flex-col-reverse justify-end gap-2 p-5 ${i % 2 === 0 ? "border-r border-ink" : ""} ${i < 2 ? "border-b border-ink" : ""}`}
              >
                <dt className="text-steel">{f.label}</dt>
                <dd className="font-display text-4xl font-semibold leading-none">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="border-t border-rule bg-paper-deep/60 py-16 sm:py-20" aria-labelledby="compromisos">
        <Container>
          <SectionTitle id="compromisos" title="Lo que te garantizamos" />
          <ul className="mt-10 grid gap-10 md:grid-cols-3">
            {commitments.map((c) => (
              <li key={c.title} className="border-t-2 border-ink pt-5">
                <h3 className="font-display text-2xl font-semibold">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-steel">{c.text}</p>
              </li>
            ))}
          </ul>

          <h2 className="mt-16 font-display text-3xl font-semibold">Certificaciones y normas</h2>
          <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
            {certifications.map((c) => (
              <li key={c.name} className="flex items-baseline justify-between gap-4 border-b border-rule py-3">
                <span className="font-semibold">{c.name}</span>
                <span className="text-right text-steel">{c.detail}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ClosingBand />
    </>
  );
}

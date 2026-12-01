import type { Metadata } from "next";
import { ButtonLink, ClosingBand, Container, SectionTitle } from "@/components/ui";
import { CaseRow, ServiceRow } from "@/components/cards";
import { PlantDrawing } from "@/components/PlantDrawing";
import { Icon } from "@/components/Icon";
import { projects, services, site, steps, telHref, testimonials, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const titleBlock = [
  { label: "Zona de cobertura", value: site.coverage },
  { label: "Emergencias", value: `Llegamos en ${site.emergencyResponse}` },
  { label: "Cotización", value: "En 72 horas, por ítem" },
  { label: "En operación desde", value: String(site.foundedYear) },
];

export default function Home() {
  const [featured, ...others] = testimonials;

  return (
    <>
      {/* Portada: titular + plano de la planta */}
      <section className="drafting-grid border-b border-rule">
        <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
          <div>
            <h1 className="font-display text-[clamp(2.75rem,6.5vw,4.75rem)] font-semibold leading-[0.98]">
              Mantenimiento, electricidad y obra para plantas que no pueden parar.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel sm:text-xl">{site.description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contacto">Pedir una visita técnica</ButtonLink>
              <ButtonLink href={whatsappLink()} variant="outline" external>
                <Icon name="whatsapp" className="h-5 w-5" /> Escribir por WhatsApp
              </ButtonLink>
            </div>
            <p className="mt-6 flex items-baseline gap-2.5 text-steel">
              <span className="h-2.5 w-2.5 shrink-0 translate-y-[-1px] rounded-full bg-signal-bright" aria-hidden="true" />
              <span>
                {site.emergencyHours}:{" "}
                <a href={telHref} className="whitespace-nowrap font-semibold text-ink underline-offset-4 hover:underline">
                  {site.phone}
                </a>
              </span>
            </p>
          </div>

          <figure>
            <div className="border-2 border-ink bg-paper/80 p-3 sm:p-5">
              <PlantDrawing className="h-auto w-full" />
            </div>
            {/* Cajetín del plano con los datos de la empresa */}
            <figcaption>
              <dl className="grid grid-cols-2 border-x-2 border-b-2 border-ink bg-paper text-sm">
                {titleBlock.map((item, i) => (
                  <div
                    key={item.label}
                    className={`px-3 py-2.5 ${i % 2 === 0 ? "border-r border-ink" : ""} ${i < 2 ? "border-b border-ink" : ""}`}
                  >
                    <dt className="text-steel">{item.label}</dt>
                    <dd className="font-display text-lg font-semibold leading-tight">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* Servicios, enlazados a las letras del plano */}
      <section className="py-20" aria-labelledby="servicios">
        <Container>
          <SectionTitle
            id="servicios"
            title="Lo que hacemos en tu planta"
            text="Cada letra del plano es un servicio. Un mismo equipo se encarga de todo, así que no tienes que coordinar a varios contratistas."
          />
          <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug}>
                <ServiceRow service={s} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Proceso: una secuencia real, por eso va numerada */}
      <section className="border-y border-rule bg-paper-deep/60 py-20" aria-labelledby="proceso">
        <Container>
          <SectionTitle id="proceso" title="Cómo trabajamos" />
          <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((step, i) => (
              <li key={step.title} className="relative md:pt-10">
                <span
                  className="font-display text-xl font-bold text-line md:absolute md:top-0 md:left-0"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                {i < steps.length - 1 && (
                  <span className="absolute top-3 left-8 right-0 hidden h-px bg-line-soft md:block" aria-hidden="true" />
                )}
                <h3 className="font-display text-2xl font-semibold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-steel">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Casos */}
      <section className="py-20" aria-labelledby="casos">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle
              id="casos"
              title="Resultados que puedes medir"
              text="Tres trabajos recientes, con el problema que había y lo que cambió después."
            />
            <ButtonLink href="/proyectos" variant="outline">
              Ver todos los proyectos
            </ButtonLink>
          </div>
          <div className="mt-10">
            {projects.slice(0, 3).map((p) => (
              <CaseRow key={p.slug} project={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* Testimonios */}
      <section className="border-t border-rule py-20" aria-label="Testimonios">
        <Container className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <figure>
            <blockquote className="font-display text-3xl font-medium leading-snug sm:text-4xl">
              “{featured.quote}”
            </blockquote>
            <figcaption className="mt-5 text-steel">
              {featured.author}, {featured.company} (testimonio ficticio)
            </figcaption>
          </figure>
          {others.map((t) => (
            <figure key={t.author} className="border-l-2 border-line pl-5">
              <blockquote className="text-lg leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-3 text-sm text-steel">
                {t.author}, {t.company} (testimonio ficticio)
              </figcaption>
            </figure>
          ))}
        </Container>
      </section>

      <ClosingBand />
    </>
  );
}

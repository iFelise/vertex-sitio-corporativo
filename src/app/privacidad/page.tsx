import type { Metadata } from "next";
import Link from "next/link";
import { Container, PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de tratamiento de datos personales",
  description: `Cómo ${site.name} recoge, usa y protege tus datos personales según la Ley 1581 de 2012, y cómo ejercer tus derechos.`,
  alternates: { canonical: "/privacidad" },
};

const LAST_UPDATED = "30 de noviembre de 2026";

const rights = [
  "Conocer, actualizar y corregir tus datos.",
  "Pedir prueba de la autorización que nos diste.",
  "Saber para qué hemos usado tus datos.",
  "Presentar quejas ante la Superintendencia de Industria y Comercio (SIC).",
  "Revocar la autorización o pedir que borremos tus datos, cuando no exista un deber legal o contractual de conservarlos.",
  "Consultar tus datos gratis.",
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-rule py-8">
      <h2 id={id} className="font-display text-3xl font-semibold">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-lg leading-relaxed text-steel [&_strong]:text-ink">{children}</div>
    </section>
  );
}

export default function PrivacidadPage() {
  return (
    <>
      <PageHero
        crumb="Política de datos"
        title="Política de tratamiento de datos personales"
        text={`Cómo usamos los datos que nos envías por el sitio web y cómo puedes consultarlos, corregirlos o pedir que los borremos. Última actualización: ${LAST_UPDATED}.`}
      />

      <Container className="py-12 sm:py-16">
        <div className="max-w-3xl">
          <p className="border-l-4 border-signal-bright bg-white p-4 text-steel">
            <strong className="text-ink">Sitio de demostración.</strong> {site.name} es una empresa ficticia; este texto
            es un modelo basado en la Ley 1581 de 2012 y el Decreto 1074 de 2015. Una empresa real debe revisarlo con un
            abogado antes de publicarlo.
          </p>

          <Section id="responsable" title="Quién es el responsable">
            <p>
              <strong>{site.legalName}</strong>, con domicilio en {site.city}, {site.region}. Puedes escribirnos a{" "}
              <a href={`mailto:${site.email}`} className="text-ink underline underline-offset-4">
                {site.email}
              </a>{" "}
              o llamar al {site.phone}.
            </p>
          </Section>

          <Section id="datos" title="Qué datos recogemos">
            <p>
              Solo los que escribes en el{" "}
              <Link href="/contacto" className="text-ink underline underline-offset-4">
                formulario de contacto
              </Link>
              : nombre, empresa (opcional), correo, teléfono, el servicio que te interesa y el mensaje.
            </p>
            <p>
              No pedimos datos sensibles, no usamos cookies de publicidad ni de seguimiento y no recogemos datos de
              menores de edad. Si la verificación anti-bots de Cloudflare está activa, Cloudflare procesa datos técnicos
              de tu navegador solo para comprobar que eres una persona.
            </p>
          </Section>

          <Section id="finalidad" title="Para qué los usamos">
            <p>Para responder tu solicitud: contactarte, agendar la visita técnica y enviarte la cotización.</p>
            <p>
              No vendemos ni cedemos tus datos, y no te enviaremos publicidad a menos que nos des una autorización aparte
              para eso.
            </p>
          </Section>

          <Section id="terceros" title="Con quién los compartimos">
            <p>
              Con proveedores que nos ayudan a operar el sitio y que solo pueden usar tus datos para prestarnos ese
              servicio: el servicio de correo que nos entrega tu solicitud (Resend), el alojamiento del sitio (Vercel) y,
              si está activa, la verificación anti-bots (Cloudflare).
            </p>
            <p>
              Estos proveedores pueden guardar la información en servidores fuera de Colombia. Al aceptar esta política
              autorizas esa transmisión, que hacemos con proveedores que ofrecen niveles adecuados de protección.
            </p>
          </Section>

          <Section id="conservacion" title="Cuánto tiempo los guardamos">
            <p>
              Mientras atendemos tu solicitud y hasta dos años después, para dar seguimiento a la cotización o al trabajo
              realizado. Pasado ese plazo los borramos, salvo que la ley nos obligue a conservarlos.
            </p>
          </Section>

          <Section id="derechos" title="Tus derechos">
            <p>Como titular de los datos, puedes:</p>
            <ul className="list-disc space-y-2 pl-6">
              {rights.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Section>

          <Section id="ejercer" title="Cómo ejercer tus derechos">
            <p>
              Escribe a{" "}
              <a href={`mailto:${site.email}`} className="text-ink underline underline-offset-4">
                {site.email}
              </a>{" "}
              con tu nombre, cómo contactarte y qué necesitas.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Consultas</strong> (saber qué datos tenemos): respondemos en máximo 10 días hábiles, prorrogables
                5 días más, con aviso previo.
              </li>
              <li>
                <strong>Reclamos</strong> (corregir, actualizar, borrar o revocar): respondemos en máximo 15 días
                hábiles, prorrogables 8 días más, con aviso previo.
              </li>
            </ul>
            <p>
              Si no quedas conforme con la respuesta, puedes acudir a la Superintendencia de Industria y Comercio en{" "}
              <a
                href="https://www.sic.gov.co"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline underline-offset-4"
              >
                sic.gov.co
              </a>
              .
            </p>
          </Section>

          <Section id="seguridad" title="Cómo protegemos tus datos">
            <p>
              El sitio funciona solo con conexión cifrada (HTTPS), las claves de los servicios no están en el código y los
              registros del servidor no guardan tu nombre, correo ni teléfono.
            </p>
          </Section>

          <Section id="cambios" title="Cambios a esta política">
            <p>
              Si la cambiamos de forma importante, lo publicaremos en esta página con la nueva fecha de actualización.
              Esta versión rige desde el {LAST_UPDATED}.
            </p>
          </Section>
        </div>
      </Container>
    </>
  );
}

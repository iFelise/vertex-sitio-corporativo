import type { Metadata } from "next";
import { Container, PageHero } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { site, telHref, whatsappLink } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contacto y cotizaciones",
  description: "Pide una visita técnica o una cotización. Respondemos en menos de 24 horas hábiles.",
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  const channels = [
    { icon: "whatsapp" as const, label: "WhatsApp", value: site.phone, href: whatsappLink(), external: true },
    { icon: "phone" as const, label: "Teléfono", value: site.phone, href: telHref },
    { icon: "mail" as const, label: "Correo", value: site.email, href: `mailto:${site.email}` },
  ];

  return (
    <>
      <PageHero
        crumb="Contacto"
        title="Cuéntanos qué necesitas"
        text="Un ingeniero revisa cada solicitud y te responde en menos de 24 horas hábiles. Si es una emergencia, llámanos."
      />

      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="border-2 border-ink bg-white p-5 sm:p-8">
            <ContactForm />
          </div>

          <aside aria-label="Otros canales de contacto" className="space-y-8">
            <div className="border-l-4 border-signal-bright pl-5">
              <h2 className="font-display text-2xl font-semibold">¿Es una emergencia?</h2>
              <p className="mt-1 text-steel">
                {site.emergencyHours}. Llegamos en {site.emergencyResponse} al {site.coverage}.
              </p>
              <a href={telHref} className="mt-3 inline-flex min-h-11 items-center gap-2 text-xl font-semibold underline-offset-4 hover:underline">
                <Icon name="phone" className="h-5 w-5 text-signal" />
                {site.phone}
              </a>
            </div>

            <ul className="border-t border-rule">
              {channels.map((c) => (
                <li key={c.label} className="border-b border-rule">
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex min-h-16 items-center gap-4 py-3 hover:text-line"
                  >
                    <Icon name={c.icon} className="h-5 w-5 shrink-0 text-line" />
                    <span>
                      <span className="block text-sm text-steel">{c.label}</span>
                      <span className="block font-semibold">{c.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="space-y-3 text-steel">
              <p className="flex gap-3">
                <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-line" /> {site.address}
              </p>
              <p className="flex gap-3">
                <Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-line" /> {site.hours}
              </p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}

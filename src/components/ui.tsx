import Link from "next/link";
import { Icon } from "./Icon";
import { site, telHref, whatsappLink } from "@/lib/site";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

const buttonStyles = {
  primary: "bg-ink text-paper hover:bg-ink-soft",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-paper",
  light: "bg-paper text-ink hover:bg-white",
  outlineLight: "border-2 border-paper/50 text-paper hover:border-paper hover:bg-paper hover:text-ink",
} as const;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof buttonStyles;
  external?: boolean;
}) {
  const className = `inline-flex min-h-12 items-center justify-center gap-2 rounded-sm px-6 text-center text-base font-semibold transition-colors duration-150 md:shrink-0 md:whitespace-nowrap ${buttonStyles[variant]}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/** Encabezado de sección: título en condensada y texto opcional. */
export function SectionTitle({ title, text, id }: { title: string; text?: string; id?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-lg leading-relaxed text-steel">{text}</p>}
    </div>
  );
}

/** Cabecera de las páginas internas, con ruta de navegación. */
export function PageHero({ crumb, title, text }: { crumb: string; title: string; text: string }) {
  return (
    <section className="drafting-grid border-b border-rule">
      <Container className="py-14 sm:py-20">
        <nav aria-label="Ruta de navegación" className="text-sm text-steel">
          <Link href="/" className="underline-offset-4 hover:text-ink hover:underline">
            Inicio
          </Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <h1 className="mt-4 max-w-3xl font-display text-5xl font-semibold leading-[1.02] sm:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-steel">{text}</p>
      </Container>
    </section>
  );
}

/** Cierre de página: pedir cotización o llamar por una emergencia. */
export function ClosingBand() {
  return (
    <section className="bg-ink text-paper" aria-labelledby="cierre">
      <Container className="grid gap-10 py-16 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <h2 id="cierre" className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl">
            Cuéntanos qué hay que arreglar, instalar o construir.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-line-soft">
            Vamos a verlo sin costo en el {site.coverage} y te enviamos la cotización en 72 horas.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contacto" variant="light">
              Pedir una visita técnica
            </ButtonLink>
            <ButtonLink href={whatsappLink()} variant="outlineLight" external>
              <Icon name="whatsapp" className="h-5 w-5" /> Escribir por WhatsApp
            </ButtonLink>
          </div>
        </div>
        <div className="border-l-4 border-signal-bright pl-5">
          <p className="font-display text-2xl font-semibold">¿Una falla que no puede esperar?</p>
          <p className="mt-1 text-line-soft">{site.emergencyHours}. Llegamos en {site.emergencyResponse}.</p>
          <a href={telHref} className="mt-3 inline-flex min-h-11 items-center gap-2 text-xl font-semibold text-white underline-offset-4 hover:underline">
            <Icon name="phone" className="h-5 w-5 text-signal-bright" />
            {site.phone}
          </a>
        </div>
      </Container>
    </section>
  );
}

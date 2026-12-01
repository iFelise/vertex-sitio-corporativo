import Link from "next/link";
import { navLinks, services, site, telHref } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-ink-soft bg-ink text-line-soft">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_1fr_1.3fr_1.3fr]">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-xs leading-relaxed">{site.tagline}</p>
        </div>

        <nav aria-labelledby="pie-navegacion">
          <h2 id="pie-navegacion" className="font-display text-lg font-semibold text-paper">
            Sitio
          </h2>
          <ul className="mt-3 space-y-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-9 items-center hover:text-paper">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="pie-servicios">
          <h2 id="pie-servicios" className="font-display text-lg font-semibold text-paper">
            Servicios
          </h2>
          <ul className="mt-3 space-y-1">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios#${s.slug}`} className="inline-flex min-h-9 items-center hover:text-paper">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-lg font-semibold text-paper">Contacto</h2>
          <address className="mt-3 space-y-2 not-italic leading-relaxed">
            <p>
              <a href={telHref} className="hover:text-paper">
                {site.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="hover:text-paper">
                {site.email}
              </a>
            </p>
            <p>{site.address}</p>
            <p>
              {site.hours}.
              <br />
              {site.emergencyHours}.
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-ink-soft">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-6 text-sm sm:flex-row sm:justify-between sm:px-6">
          <p>
            {site.legalName}.{" "}
            <Link href="/privacidad" className="underline underline-offset-4 hover:text-paper">
              Política de datos personales
            </Link>
          </p>
          <p>Proyecto demostrativo de portafolio: la empresa, los datos y los testimonios son ficticios.</p>
        </div>
      </div>
    </footer>
  );
}

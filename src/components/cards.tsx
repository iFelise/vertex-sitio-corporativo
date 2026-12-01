import Link from "next/link";
import { projects, serviceByRef, type Service } from "@/lib/site";
import { Icon } from "./Icon";

type Project = (typeof projects)[number];

/** Letra de referencia del plano (A–F). */
export function RefMark({ letter, size = "md" }: { letter: string; size?: "md" | "lg" }) {
  const dims = size === "lg" ? "h-12 w-12 text-2xl" : "h-9 w-9 text-lg";
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full border-2 border-signal bg-paper font-display font-bold text-signal ${dims}`}
      aria-hidden="true"
    >
      {letter}
    </span>
  );
}

/** Fila compacta de servicio para la portada. */
export function ServiceRow({ service }: { service: Service }) {
  return (
    <Link
      href={`/servicios#${service.slug}`}
      className="group flex h-full gap-4 border-t border-rule py-6 transition-colors duration-150 hover:border-ink"
    >
      <RefMark letter={service.ref} />
      <span>
        <span className="block font-display text-2xl font-semibold leading-tight group-hover:underline group-hover:underline-offset-4">
          {service.title}
        </span>
        <span className="mt-1.5 block leading-relaxed text-steel">{service.summary}</span>
      </span>
    </Link>
  );
}

/** Caso de proyecto: el resultado medido manda, el contexto acompaña. */
export function CaseRow({ project, detailed = false }: { project: Project; detailed?: boolean }) {
  const service = serviceByRef(project.service);
  return (
    <article className="grid gap-4 border-t-2 border-ink py-8 md:grid-cols-[minmax(0,14rem)_1fr] md:gap-10">
      <p>
        <span className="block font-display text-6xl font-semibold leading-none">{project.metric}</span>
        <span className="mt-2 block text-steel">{project.metricLabel}</span>
      </p>
      <div>
        <h3 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">{project.title}</h3>
        <p className="mt-2 text-sm text-steel">
          {project.client}, {project.year}
          {service && (
            <>
              {". "}
              <Link href={`/servicios#${service.slug}`} className="underline underline-offset-4 hover:text-ink">
                {service.title}
              </Link>
            </>
          )}
        </p>
        {detailed ? (
          <dl className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="font-semibold">El problema</dt>
              <dd className="mt-1 leading-relaxed text-steel">{project.problem}</dd>
            </div>
            <div>
              <dt className="font-semibold">Lo que hicimos</dt>
              <dd className="mt-1 leading-relaxed text-steel">{project.solution}</dd>
            </div>
          </dl>
        ) : (
          <p className="mt-4 max-w-2xl leading-relaxed text-steel">{project.solution}</p>
        )}
      </div>
    </article>
  );
}

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 leading-relaxed">
          <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-line" />
          {item}
        </li>
      ))}
    </ul>
  );
}

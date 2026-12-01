import Link from "next/link";
import { site } from "@/lib/site";

/** Marca: dos trazos que se encuentran en un vértice, con el nodo en color de señal. */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3.5 5 L12 19.5 L20.5 5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="miter" />
      <circle cx="12" cy="19.5" r="2.4" fill="var(--color-signal-bright)" />
    </svg>
  );
}

export function Logo({ onClick, inverted = false }: { onClick?: () => void; inverted?: boolean }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={`inline-flex min-h-11 items-center gap-2 ${inverted ? "text-paper" : "text-ink"}`}
      aria-label={`${site.name}, ir al inicio`}
    >
      <LogoMark />
      <span className="font-display text-2xl font-bold tracking-wide">{site.name}</span>
    </Link>
  );
}

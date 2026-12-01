"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Cerrar el menú móvil con la tecla Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo onClick={close} />

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center border-b-2 px-3 text-[15px] font-medium transition-colors duration-150 ${
                    isActive(link.href)
                      ? "border-signal text-ink"
                      : "border-transparent text-steel hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/contacto"
          className="hidden min-h-11 items-center rounded-sm bg-ink px-5 text-[15px] font-semibold text-paper transition-colors duration-150 hover:bg-ink-soft md:inline-flex"
        >
          Pedir cotización
        </Link>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-sm text-ink md:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
        </button>
      </div>

      {open && (
        <nav id="menu-movil" aria-label="Menú móvil" className="border-t border-rule bg-paper md:hidden">
          <ul className="px-4 py-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`flex min-h-12 items-center border-l-2 pl-3 text-lg font-medium ${
                    isActive(link.href) ? "border-signal text-ink" : "border-transparent text-steel"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <Link
                href="/contacto"
                onClick={close}
                className="flex min-h-12 items-center justify-center rounded-sm bg-ink font-semibold text-paper"
              >
                Pedir cotización
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

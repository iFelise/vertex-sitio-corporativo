import { describe, expect, it } from "vitest";
import { navLinks, projects, services, serviceByRef, whatsappLink } from "./site";

describe("contenido del sitio", () => {
  it("cada servicio tiene una letra y un slug únicos", () => {
    expect(new Set(services.map((s) => s.ref)).size).toBe(services.length);
    expect(new Set(services.map((s) => s.slug)).size).toBe(services.length);
  });

  it("cada proyecto apunta a un servicio existente", () => {
    for (const p of projects) expect(serviceByRef(p.service), p.slug).toBeDefined();
  });

  it("la navegación no repite rutas", () => {
    expect(new Set(navLinks.map((l) => l.href)).size).toBe(navLinks.length);
  });

  it("el enlace de WhatsApp codifica el mensaje", () => {
    const url = new URL(whatsappLink("Hola, ¿tienen cupo?"));
    expect(url.hostname).toBe("wa.me");
    expect(url.searchParams.get("text")).toBe("Hola, ¿tienen cupo?");
  });
});

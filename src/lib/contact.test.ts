import { describe, expect, it, vi } from "vitest";
import { afterEach } from "vitest";
import { MIN_FILL_MS, createRateLimiter, handleContact, sendWithResend, verifyTurnstile } from "./contact";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

function form(overrides: Record<string, string> = {}) {
  const fd = new FormData();
  const base: Record<string, string> = {
    name: "Laura Gómez",
    company: "Planta Demo",
    email: "laura@ejemplo.test",
    phone: "+57 300 111 2233",
    service: "Obra civil y adecuaciones",
    message: "Necesitamos adecuar una bodega de 500 m² en Itagüí.",
    privacy: "on",
    ...overrides,
  };
  for (const [k, v] of Object.entries(base)) if (v !== "") fd.set(k, v);
  return fd;
}

const always = () => true;

describe("handleContact", () => {
  it("envía una solicitud válida y saluda por el primer nombre", async () => {
    const send = vi.fn().mockResolvedValue(undefined);
    const res = await handleContact(form(), { allow: always, send });

    expect(res.status).toBe("success");
    expect(res.message).toContain("Laura");
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ email: "laura@ejemplo.test", privacy: "on" }));
  });

  it("devuelve errores por campo y conserva lo escrito", async () => {
    const send = vi.fn();
    const res = await handleContact(form({ email: "no-es-correo", message: "corto", privacy: "" }), {
      allow: always,
      send,
    });

    expect(res.status).toBe("error");
    expect(Object.keys(res.errors ?? {}).sort()).toEqual(["email", "message", "privacy"]);
    expect(res.values?.name).toBe("Laura Gómez");
    expect(send).not.toHaveBeenCalled();
  });

  it("rechaza servicios que no están en la lista", async () => {
    const res = await handleContact(form({ service: "Hackeo" }), { allow: always, send: vi.fn() });
    expect(res.errors?.service).toBeDefined();
  });

  it("descarta en silencio a los bots que llenan el campo trampa", async () => {
    const send = vi.fn();
    const fd = form();
    fd.set("website", "spam.example");
    const res = await handleContact(fd, { allow: always, send });

    expect(res.status).toBe("success");
    expect(send).not.toHaveBeenCalled();
  });

  it("no cuenta los envíos con errores para el límite", async () => {
    const allow = vi.fn(() => true);
    await handleContact(form({ email: "" }), { allow, send: vi.fn() });
    expect(allow).not.toHaveBeenCalled();
  });

  it("bloquea cuando se supera el límite", async () => {
    const send = vi.fn();
    const res = await handleContact(form(), { allow: () => false, send });
    expect(res.status).toBe("error");
    expect(send).not.toHaveBeenCalled();
  });

  it("informa el fallo si el envío de correo falla", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await handleContact(form(), { allow: always, send: vi.fn().mockRejectedValue(new Error("caído")) });
    expect(res.status).toBe("error");
    expect(res.message).toMatch(/WhatsApp/);
    expect(res.values?.email).toBe("laura@ejemplo.test");
  });
});

describe("defensas anti-bots", () => {
  it("no envía formularios llenados más rápido de lo humanamente posible", async () => {
    const send = vi.fn();
    const fd = form();
    fd.set("startedAt", "1000");
    const res = await handleContact(fd, { allow: always, send, now: 1000 + MIN_FILL_MS - 1 });
    expect(res.status).toBe("error");
    expect(res.values?.name).toBe("Laura Gómez");
    expect(send).not.toHaveBeenCalled();
  });

  it("si el envío rápido tiene errores, muestra los errores (no la trampa)", async () => {
    const fd = form({ email: "" });
    fd.set("startedAt", "1000");
    const res = await handleContact(fd, { allow: always, send: vi.fn(), now: 1001 });
    expect(res.errors?.email).toBeDefined();
  });

  it("acepta a quien tardó un tiempo normal", async () => {
    const send = vi.fn().mockResolvedValue(undefined);
    const fd = form();
    fd.set("startedAt", "1000");
    await handleContact(fd, { allow: always, send, now: 1000 + 30_000 });
    expect(send).toHaveBeenCalledOnce();
  });

  it("no envía si la verificación de Turnstile falla", async () => {
    const send = vi.fn();
    const res = await handleContact(form(), { allow: always, send, verifyHuman: async () => false });
    expect(res.status).toBe("error");
    expect(send).not.toHaveBeenCalled();
  });

  it("rechaza teléfonos sin dígitos suficientes", async () => {
    const res = await handleContact(form({ phone: "(((---)))" }), { allow: always, send: vi.fn() });
    expect(res.errors?.phone).toBeDefined();
  });
});

describe("verifyTurnstile", () => {
  it("está apagado si no hay clave secreta", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    expect(await verifyTurnstile("")).toBe(true);
  });

  it("exige token cuando hay clave y respeta la respuesta de Cloudflare", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secreto-de-prueba");
    expect(await verifyTurnstile("")).toBe(false);

    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: true }))));
    expect(await verifyTurnstile("token")).toBe(true);

    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ success: false }))));
    expect(await verifyTurnstile("token")).toBe(false);
  });

  it("falla cerrado si Cloudflare no responde", async () => {
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secreto-de-prueba");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("sin red")));
    expect(await verifyTurnstile("token")).toBe(false);
  });
});

describe("sendWithResend", () => {
  const data = {
    name: "Laura Gómez",
    company: "",
    email: "laura@ejemplo.test",
    phone: "+57 300 111 2233",
    service: "Interventoría",
    message: "Mensaje de prueba suficientemente largo.",
    privacy: "on" as const,
  };

  it("en modo demo no escribe datos personales en el log", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const log = vi.spyOn(console, "info").mockImplementation(() => {});
    await sendWithResend(data);
    const printed = log.mock.calls.flat().join(" ");
    expect(printed).not.toContain("laura@ejemplo.test");
    expect(printed).not.toContain("Laura");
  });

  it("lanza error si Resend rechaza el envío", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_prueba");
    vi.stubEnv("CONTACT_TO_EMAIL", "ventas@ejemplo.test");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 422 })));
    await expect(sendWithResend(data)).rejects.toThrow("422");
  });
});

describe("createRateLimiter", () => {
  it("no crece sin límite con muchas IP distintas", () => {
    const allow = createRateLimiter(5, 1000, 3);
    for (let i = 0; i < 10; i++) allow(`ip-${i}`, 0);
    // La IP más antigua fue expulsada, así que vuelve a tener cupo completo.
    for (let i = 0; i < 5; i++) expect(allow("ip-0", 1)).toBe(true);
  });

  it("permite N envíos por ventana y libera al terminarla", () => {
    const allow = createRateLimiter(2, 1000);
    expect(allow("ip", 0)).toBe(true);
    expect(allow("ip", 10)).toBe(true);
    expect(allow("ip", 20)).toBe(false);
    expect(allow("otra-ip", 20)).toBe(true);
    expect(allow("ip", 1500)).toBe(true);
  });
});

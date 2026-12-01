import { z } from "zod";
import { contactSchema, type ContactField, type ContactInput, type ContactState } from "./contact-schema";

const FIELDS: ContactField[] = ["name", "company", "email", "phone", "service", "message", "privacy"];

/** Un formulario completado en menos de esto lo llenó un programa, no una persona. */
export const MIN_FILL_MS = 2500;

export type SendFn = (data: ContactInput) => Promise<void>;

/**
 * Límite simple por IP: máximo `limit` envíos por ventana.
 * Vive en la memoria del proceso, así que en servidores sin estado (Vercel) es
 * un freno básico, no una garantía. Para producción: Upstash Rate Limit.
 */
export function createRateLimiter(limit = 5, windowMs = 10 * 60 * 1000, maxKeys = 5000) {
  const hits = new Map<string, number[]>();
  return function allow(key: string, now = Date.now()) {
    // Evita que el mapa crezca sin fin cuando llegan muchas IP distintas.
    if (hits.size >= maxKeys) {
      for (const [k, times] of hits) if (times.every((t) => now - t >= windowMs)) hits.delete(k);
      if (hits.size >= maxKeys) hits.delete(hits.keys().next().value!);
    }
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      return false;
    }
    recent.push(now);
    hits.set(key, recent);
    return true;
  };
}

type Deps = {
  allow: () => boolean;
  send: SendFn;
  /** Verificación anti-bots (Cloudflare Turnstile). Sin configurar, devuelve true. */
  verifyHuman?: (token: string) => Promise<boolean>;
  now?: number;
};

/** Lógica del formulario sin dependencias de Next.js, para poder probarla. */
export async function handleContact(
  formData: FormData,
  { allow, send, verifyHuman = async () => true, now = Date.now() }: Deps,
): Promise<ContactState> {
  const raw = Object.fromEntries(FIELDS.map((f) => [f, formData.get(f)?.toString() ?? ""])) as Record<ContactField, string>;
  const silentOk: ContactState = { status: "success", message: "Recibimos tu solicitud." };
  // `raw.privacy` vacío cuenta como no marcado.

  // Campo trampa: respondemos "éxito" sin procesar nada, para no darles pistas a los bots.
  if (formData.get("website")) return silentOk;

  const parsed = contactSchema.safeParse({ ...raw, privacy: raw.privacy || undefined });
  if (!parsed.success) {
    return {
      status: "error",
      message: "Corrige estos campos para enviar la solicitud:",
      errors: z.flattenError(parsed.error).fieldErrors,
      values: raw,
    };
  }

  // Trampa de tiempo: va después de validar para no ocultar errores reales, y nunca
  // finge un envío (una persona con autocompletado podría ser rápida): pide reenviar.
  const startedAt = Number(formData.get("startedAt"));
  if (startedAt > 0 && now - startedAt < MIN_FILL_MS) {
    return {
      status: "error",
      message: "El formulario se envió demasiado rápido. Revisa tus datos y pulsa Enviar solicitud de nuevo.",
      values: raw,
    };
  }

  // Solo cuentan los envíos válidos, para no bloquear a quien corrige errores.
  if (!allow()) {
    return {
      status: "error",
      message: "Enviaste varias solicitudes seguidas. Espera unos minutos o escríbenos por WhatsApp.",
      values: raw,
    };
  }

  if (!(await verifyHuman(formData.get("cf-turnstile-response")?.toString() ?? ""))) {
    return {
      status: "error",
      message: "No pudimos comprobar que eres una persona. Completa la verificación y envía de nuevo.",
      values: raw,
    };
  }

  try {
    await send(parsed.data);
  } catch (err) {
    console.error("[contacto] Error enviando la solicitud:", err instanceof Error ? err.message : err);
    return {
      status: "error",
      message: "La solicitud no se pudo enviar. Inténtalo de nuevo o escríbenos por WhatsApp.",
      values: raw,
    };
  }

  const firstName = parsed.data.name.split(/\s+/)[0];
  return {
    status: "success",
    message: `Gracias, ${firstName}. Un ingeniero revisará tu solicitud y te responderá en menos de 24 horas hábiles.`,
  };
}

/**
 * Verifica el token de Cloudflare Turnstile en el servidor.
 * Sin TURNSTILE_SECRET_KEY la verificación está apagada (modo demo).
 * Si Cloudflare no responde, falla cerrado: mejor pedir reintento que dejar pasar bots.
 */
export async function verifyTurnstile(token: string, ip?: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

/** Envía la solicitud por correo con Resend, o solo deja constancia en el log si no está configurado. */
export async function sendWithResend(data: ContactInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    // Sin datos personales en el log (Ley 1581): solo qué servicio se pidió.
    console.info(`[contacto] Modo demo: solicitud de "${data.service}" recibida.`);
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "VERTEX Web <onboarding@resend.dev>",
      to: [to],
      reply_to: data.email,
      subject: `Nueva solicitud: ${data.service} (${data.name})`,
      text: [
        `Nombre: ${data.name}`,
        `Empresa: ${data.company || "No indicó"}`,
        `Correo: ${data.email}`,
        `Teléfono: ${data.phone}`,
        `Servicio: ${data.service}`,
        "",
        data.message,
      ].join("\n"),
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Resend respondió ${res.status}`);
}

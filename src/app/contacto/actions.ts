"use server";

import { headers } from "next/headers";
import { createRateLimiter, handleContact, sendWithResend, verifyTurnstile } from "@/lib/contact";
import type { ContactState } from "@/lib/contact-schema";

const allow = createRateLimiter();

/** Server Action del formulario de contacto. La lógica vive en `@/lib/contact`. */
export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const h = await headers();
  // x-real-ip lo pone la plataforma (Vercel); x-forwarded-for puede traer valores del cliente.
  const ip = h.get("x-real-ip") || h.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "desconocida";
  return handleContact(formData, {
    allow: () => allow(ip),
    send: sendWithResend,
    verifyHuman: (token) => verifyTurnstile(token, ip === "desconocida" ? undefined : ip),
  });
}

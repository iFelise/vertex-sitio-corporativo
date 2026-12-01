"use client";

import { useActionState, useEffect, useRef } from "react";
import { contactFieldLabels, serviceOptions, type ContactField, type ContactState } from "@/lib/contact-schema";
import { sendContact } from "./actions";
import { Icon } from "@/components/Icon";
import { Turnstile } from "./Turnstile";

const initialState: ContactState = { status: "idle" };
const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/** Marca la hora en que el formulario aparece en pantalla (solo en el navegador). */
const stampStart = (el: HTMLInputElement | null) => {
  if (el && !el.value) el.value = String(Date.now());
};

const inputBase =
  "mt-1.5 block min-h-12 w-full rounded-sm border-2 bg-white px-3 py-2.5 text-base text-ink outline-none transition-colors duration-150 placeholder:text-steel/70 focus:border-line";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initialState);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  // Mover el foco al resultado para que lectores de pantalla y teclado lo encuentren.
  useEffect(() => {
    if (state.status === "error") summaryRef.current?.focus();
    if (state.status === "success") successRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="border-l-4 border-line bg-white p-8">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-line text-white">
          <Icon name="check" className="h-6 w-6" />
        </span>
        <h2 ref={successRef} tabIndex={-1} className="mt-4 font-display text-3xl font-semibold outline-none">
          Solicitud enviada
        </h2>
        <p className="mt-2 text-lg leading-relaxed text-steel">{state.message}</p>
      </div>
    );
  }

  const err = (f: ContactField) => state.errors?.[f]?.[0];
  const val = (f: ContactField) => state.values?.[f] ?? "";
  const fieldProps = (f: ContactField) => ({
    id: f,
    name: f,
    "aria-invalid": err(f) ? true : undefined,
    "aria-describedby": [err(f) ? `${f}-error` : null, f === "phone" ? "phone-help" : null].filter(Boolean).join(" ") || undefined,
  });
  const inputClass = (f: ContactField) => `${inputBase} ${err(f) ? "border-signal" : "border-rule"}`;
  const fieldError = (f: ContactField) =>
    err(f) ? (
      <p id={`${f}-error`} className="mt-1.5 text-sm font-medium text-signal">
        {err(f)}
      </p>
    ) : null;
  const errorFields = Object.keys(state.errors ?? {}) as ContactField[];

  return (
    // key: remonta el formulario tras cada respuesta para que los valores enviados se conserven.
    <form key={JSON.stringify(state.values ?? {})} action={formAction} noValidate className="space-y-6">
      {state.status === "error" && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="border-l-4 border-signal bg-white p-4 outline-none">
          <p className="font-semibold">{state.message}</p>
          {errorFields.length > 0 && (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {errorFields.map((f) => (
                <li key={f}>
                  <a href={`#${f}`} className="underline underline-offset-2">
                    {contactFieldLabels[f]}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Campo trampa anti-bots: invisible para las personas */}
      <div className="hidden" aria-hidden="true">
        <label>
          No llenar
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <input type="hidden" name="startedAt" ref={stampStart} />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-semibold">
            {contactFieldLabels.name}
          </label>
          <input {...fieldProps("name")} autoComplete="name" defaultValue={val("name")} className={inputClass("name")} />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="company" className="font-semibold">
            {contactFieldLabels.company} <span className="font-normal text-steel">(opcional)</span>
          </label>
          <input {...fieldProps("company")} autoComplete="organization" defaultValue={val("company")} className={inputClass("company")} />
          {fieldError("company")}
        </div>
        <div>
          <label htmlFor="email" className="font-semibold">
            {contactFieldLabels.email}
          </label>
          <input {...fieldProps("email")} type="email" autoComplete="email" inputMode="email" defaultValue={val("email")} className={inputClass("email")} />
          {fieldError("email")}
        </div>
        <div>
          <label htmlFor="phone" className="font-semibold">
            {contactFieldLabels.phone}
          </label>
          <input {...fieldProps("phone")} type="tel" autoComplete="tel" inputMode="tel" defaultValue={val("phone")} className={inputClass("phone")} />
          <p id="phone-help" className="mt-1.5 text-sm text-steel">
            Te escribimos por WhatsApp si es más fácil para ti.
          </p>
          {fieldError("phone")}
        </div>
      </div>

      <div>
        <label htmlFor="service" className="font-semibold">
          {contactFieldLabels.service}
        </label>
        <select {...fieldProps("service")} defaultValue={val("service")} className={inputClass("service")}>
          <option value="" disabled>
            Elige una opción
          </option>
          {serviceOptions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {fieldError("service")}
      </div>

      <div>
        <label htmlFor="message" className="font-semibold">
          {contactFieldLabels.message}
        </label>
        <textarea
          {...fieldProps("message")}
          rows={5}
          defaultValue={val("message")}
          placeholder="Qué equipo o espacio es, dónde queda y qué tan urgente es."
          className={inputClass("message")}
        />
        {fieldError("message")}
      </div>

      <div>
        <label className="flex min-h-11 items-start gap-3">
          <input
            type="checkbox"
            name="privacy"
            defaultChecked={val("privacy") === "on"}
            aria-invalid={err("privacy") ? true : undefined}
            aria-describedby={err("privacy") ? "privacy-error" : undefined}
            id="privacy"
            className="mt-1 h-5 w-5 shrink-0 accent-ink"
          />
          <span className="text-steel">
            Autorizo a VERTEX a usar mis datos solo para responder esta solicitud, según su{" "}
            <a
              href="/privacidad"
              target="_blank"
              rel="noopener"
              className="text-ink underline underline-offset-4"
            >
              política de datos personales<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>{" "}
            (Ley 1581 de 2012).
          </span>
        </label>
        {fieldError("privacy")}
      </div>

      {turnstileSiteKey && <Turnstile siteKey={turnstileSiteKey} />}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-ink px-8 text-base font-semibold text-paper transition-colors duration-150 hover:bg-ink-soft disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {pending ? "Enviando solicitud…" : "Enviar solicitud"}
      </button>
    </form>
  );
}

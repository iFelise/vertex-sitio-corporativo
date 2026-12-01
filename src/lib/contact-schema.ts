import { z } from "zod";
import { services } from "./site";

export const serviceOptions: [string, ...string[]] = [
  services[0].title,
  ...services.slice(1).map((s) => s.title),
  "Otro",
];

export const contactSchema = z.object({
  name: z.string().trim().min(3, "Escribe tu nombre y apellido.").max(80, "Usa máximo 80 caracteres."),
  company: z.string().trim().max(80, "Usa máximo 80 caracteres.").optional().or(z.literal("")),
  email: z.email("Escribe un correo con el formato nombre@empresa.com.").trim().max(120),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, "Escribe un teléfono de 7 a 15 dígitos; puedes usar espacios y +.")
    // La expresión anterior acepta "(((-)))"; además exigimos 7 a 15 dígitos reales (norma E.164).
    .refine((v) => {
      const digits = v.replace(/\D/g, "").length;
      return digits >= 7 && digits <= 15;
    }, "Escribe un teléfono de 7 a 15 dígitos; puedes usar espacios y +."),
  service: z.enum(serviceOptions, "Elige el servicio que necesitas."),
  message: z
    .string()
    .trim()
    .min(20, "Cuéntanos un poco más: mínimo 20 caracteres.")
    .max(2000, "Usa máximo 2000 caracteres."),
  privacy: z.literal("on", "Marca la autorización para que podamos responderte."),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;

export const contactFieldLabels: Record<ContactField, string> = {
  name: "Nombre y apellido",
  company: "Empresa",
  email: "Correo",
  phone: "Teléfono o WhatsApp",
  service: "Servicio que necesitas",
  message: "Qué necesitas",
  privacy: "Autorización de datos",
};

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string[]>>;
  values?: Partial<Record<ContactField, string>>;
};

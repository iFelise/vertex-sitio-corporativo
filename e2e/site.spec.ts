import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = [
  { path: "/", h1: /plantas que no pueden parar/ },
  { path: "/servicios", h1: /un solo equipo responsable/ },
  { path: "/proyectos", h1: /lo que cambió/ },
  { path: "/nosotros", h1: /no puede esperar/ },
  { path: "/contacto", h1: /Cuéntanos qué necesitas/ },
  { path: "/privacidad", h1: /Política de tratamiento de datos personales/ },
];

/** Registra errores de consola y de página para fallar si aparece alguno. */
function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

for (const { path, h1 } of pages) {
  test(`${path} carga sin errores y es accesible`, async ({ page }) => {
    const errors = trackErrors(page);
    const res = await page.goto(path);

    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(h1);
    await expect(page).toHaveTitle(/VERTEX/);

    // Sin scroll horizontal (el error de diseño más común en celular).
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);

    // Auditoría automática de accesibilidad (WCAG 2.1 A y AA).
    const a11y = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const serious = a11y.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);

    expect(errors).toEqual([]);
  });
}

test("las respuestas llevan las cabeceras de seguridad", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["strict-transport-security"]).toContain("max-age=");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("el formulario enlaza la política de datos en una pestaña nueva", async ({ page }) => {
  await page.goto("/contacto");
  const link = page.locator("form").getByRole("link", { name: /política de datos personales/ });
  await expect(link).toHaveAttribute("href", "/privacidad");
  await expect(link).toHaveAttribute("target", "_blank");
});

test("una ruta inexistente muestra la página 404", async ({ page }) => {
  const res = await page.goto("/no-existe");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/no está en el plano/);
});

test("la navegación principal lleva a cada sección", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) await page.getByRole("button", { name: "Abrir menú" }).click();
  const nav = page.getByRole("navigation", { name: isMobile ? "Menú móvil" : "Principal" });
  await nav.getByRole("link", { name: "Servicios" }).click();
  await expect(page).toHaveURL(/\/servicios$/);
  await expect(page.getByRole("heading", { level: 2, name: "Mantenimiento industrial" })).toBeVisible();
});

test("el menú móvil se cierra con Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile, "solo aplica en celular");
  await page.goto("/");
  await page.getByRole("button", { name: "Abrir menú" }).click();
  await expect(page.getByRole("navigation", { name: "Menú móvil" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Menú móvil" })).toBeHidden();
});

test.describe("formulario de contacto", () => {
  test("enviarlo vacío muestra los errores y lleva el foco al resumen", async ({ page }) => {
    await page.goto("/contacto");
    await page.getByRole("button", { name: "Enviar solicitud" }).click();

    // Dentro del formulario (Next.js tiene otro role="alert" para anunciar rutas).
    const summary = page.locator("form").getByRole("alert");
    await expect(summary).toContainText("Corrige estos campos");
    await expect(summary).toBeFocused();
    await expect(page.getByLabel("Correo")).toHaveAttribute("aria-invalid", "true");

    // Los enlaces del resumen llevan al campo con error.
    await summary.getByRole("link", { name: "Correo" }).click();
    await expect(page).toHaveURL(/#email$/);
  });

  test("una solicitud válida se envía y confirma con el nombre", async ({ page }) => {
    await page.goto("/contacto");
    await page.getByLabel("Nombre y apellido").fill("Laura Prueba");
    await page.getByLabel("Correo").fill("laura@ejemplo.test");
    await page.getByLabel("Teléfono o WhatsApp").fill("+57 300 111 2233");
    await page.getByLabel("Servicio que necesitas").selectOption("Interventoría");
    await page.getByLabel("Qué necesitas").fill("Necesitamos supervisar una obra de 800 m² en Envigado.");
    await page.getByRole("checkbox").check();
    // Una persona real tarda más que la trampa de tiempo anti-bots.
    await page.waitForTimeout(2700);
    await page.getByRole("button", { name: "Enviar solicitud" }).click();

    const done = page.getByRole("heading", { name: "Solicitud enviada" });
    await expect(done).toBeVisible();
    await expect(done).toBeFocused();
    await expect(page.getByText(/Gracias, Laura/)).toBeVisible();
  });

  test("un bot que llena el formulario al instante no pasa", async ({ page }) => {
    await page.goto("/contacto");
    await page.getByLabel("Nombre y apellido").fill("Bot");
    await page.getByLabel("Correo").fill("bot@ejemplo.test");
    await page.getByLabel("Teléfono o WhatsApp").fill("3001112233");
    await page.getByLabel("Servicio que necesitas").selectOption("Otro");
    await page.getByLabel("Qué necesitas").fill("Mensaje automático de un programa.");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Enviar solicitud" }).click();

    // No se envía: se pide revisar y reenviar, conservando lo escrito.
    await expect(page.locator("form").getByRole("alert")).toContainText("demasiado rápido");
    await expect(page.getByRole("heading", { name: "Solicitud enviada" })).toHaveCount(0);
    await expect(page.getByLabel("Correo")).toHaveValue("bot@ejemplo.test");
  });
});

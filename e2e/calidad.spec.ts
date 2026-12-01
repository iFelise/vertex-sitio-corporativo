import { expect, test } from "@playwright/test";

const routes = ["/", "/servicios", "/proyectos", "/nosotros", "/contacto", "/privacidad"];

test.describe("enlaces y SEO", () => {
  test("todos los enlaces internos funcionan y sus anclas existen", async ({ page, request }) => {
    const checked = new Set<string>();
    for (const route of routes) {
      await page.goto(route);
      const hrefs = await page.$$eval("a[href^='/']", (as) => as.map((a) => a.getAttribute("href")!));
      for (const href of hrefs) {
        if (checked.has(href)) continue;
        checked.add(href);
        const [path, hash] = href.split("#");
        const res = await request.get(path || "/");
        expect(res.status(), href).toBe(200);
        if (hash) expect(await res.text(), `ancla #${hash}`).toContain(`id="${hash}"`);
      }
    }
    expect(checked.size).toBeGreaterThan(10);
  });

  test("cada página tiene título, descripción y canonical propios", async ({ page }) => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const route of routes) {
      await page.goto(route);
      const title = await page.title();
      const desc = await page.locator('meta[name="description"]').getAttribute("content");
      expect(title.length, `${route} título`).toBeLessThanOrEqual(70);
      expect(desc?.length ?? 0, `${route} descripción`).toBeGreaterThan(50);
      expect(desc!.length, `${route} descripción`).toBeLessThanOrEqual(160);
      titles.add(title);
      descriptions.add(desc!);
      const canonical = route === "/" ? /\/$|vercel\.app$/ : new RegExp(`${route}$`);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
      await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    }
    expect(titles.size).toBe(routes.length);
    expect(descriptions.size).toBe(routes.length);
  });

  test("sitemap y robots listan el sitio", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const r of routes.slice(1)) expect(sitemap).toContain(`${r}</loc>`);
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Sitemap:");
  });

  test("los datos estructurados son JSON válido", async ({ page }) => {
    await page.goto("/");
    const raw = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(raw!);
    expect(data["@type"]).toBe("HomeAndConstructionBusiness");
    expect(data.makesOffer.length).toBe(6);
  });
});

test.describe("teclado y movimiento", () => {
  test("el primer Tab muestra 'Saltar al contenido' y lleva al contenido", async ({ page, isMobile }) => {
    test.skip(isMobile, "en celular no hay teclado físico");
    await page.goto("/servicios");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Saltar al contenido" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#contenido$/);
  });

  test("con 'reducir movimiento' el plano no se anima", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    const animation = await page.locator(".plan-stroke").first().evaluate((el) => getComputedStyle(el).animationName);
    expect(animation).toBe("none");
    await ctx.close();
  });
});

test.describe("rendimiento", () => {
  test("la portada no salta al cargar y pinta rápido", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    const { cls, lcp } = await page.evaluate(
      () =>
        new Promise<{ cls: number; lcp: number }>((resolve) => {
          let cls = 0;
          let lcp = 0;
          new PerformanceObserver((l) => {
            for (const e of l.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[])
              if (!e.hadRecentInput) cls += e.value;
          }).observe({ type: "layout-shift", buffered: true });
          new PerformanceObserver((l) => {
            const last = l.getEntries().at(-1);
            if (last) lcp = last.startTime;
          }).observe({ type: "largest-contentful-paint", buffered: true });
          setTimeout(() => resolve({ cls, lcp }), 1500);
        }),
    );
    expect(cls, "Cumulative Layout Shift").toBeLessThan(0.1);
    expect(lcp, "Largest Contentful Paint (ms)").toBeLessThan(2500);
  });

  test("las páginas pesan poco", async ({ page }) => {
    let bytes = 0;
    page.on("response", async (r) => {
      const len = Number(r.headers()["content-length"] ?? 0);
      bytes += len || (await r.body().catch(() => Buffer.alloc(0))).length;
    });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    expect(bytes / 1024, "KB transferidos").toBeLessThan(1024);
  });
});

test.describe("sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("el contenido se ve y el formulario igual valida en el servidor", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    await page.goto("/contacto");
    await page.getByRole("button", { name: "Enviar solicitud" }).click();
    await expect(page.getByText("Corrige estos campos")).toBeVisible();
  });
});

test.describe("casos límite del formulario", () => {
  test("textos largos y caracteres especiales se manejan sin romper la página", async ({ page }) => {
    await page.goto("/contacto");
    await page.getByLabel("Nombre y apellido").fill("N".repeat(81));
    await page.getByLabel("Correo").fill("ñandú@ejemplo.test");
    await page.getByLabel("Teléfono o WhatsApp").fill("+57 (300) 111-2233");
    await page.getByLabel("Servicio que necesitas").selectOption("Otro");
    await page.getByLabel("Qué necesitas").fill(`<script>alert(1)</script> ${"texto ".repeat(10)}`);
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Enviar solicitud" }).click();

    await expect(page.getByText("Usa máximo 80 caracteres.")).toBeVisible();
    // El texto peligroso se devuelve como texto, no se ejecuta.
    await expect(page.getByLabel("Qué necesitas")).toHaveValue(/<script>alert\(1\)<\/script>/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false);
  });
});

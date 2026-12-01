# VERTEX: sitio web corporativo (proyecto demostrativo)

> **Proyecto de portafolio.** VERTEX Ingeniería & Mantenimiento es una empresa **ficticia**. Los datos, los proyectos y los testimonios son de ejemplo.

Sitio corporativo para una empresa de mantenimiento industrial, electricidad y obra civil en Medellín. Su objetivo es **convertir visitas en solicitudes de visita técnica**.

## El problema
Muchas empresas de servicios técnicos dependen de recomendaciones y redes sociales. No tienen un lugar donde explicar qué hacen, mostrar resultados medibles y recibir solicitudes completas.

## La solución
- **Portada con un plano técnico animado** de una planta. Cada letra (A–F) señala un servicio, y la lista de servicios usa las mismas letras.
- **Cajetín del plano** con los datos clave: cobertura, tiempo de respuesta a emergencias, plazo de cotización y años de operación.
- **Casos con resultado medido**, con el problema, lo que se hizo y lo que cambió.
- **Formulario de cotización**:
  - validación en el servidor, con un resumen de errores enlazado a cada campo;
  - el foco va al resultado después de enviar;
  - defensa contra bots en capas: campo trampa, trampa de tiempo, límite de envíos por IP y Cloudflare Turnstile opcional;
  - envío de correo opcional con Resend.
- **Política de datos personales** (`/privacidad`) según la Ley 1581 de 2012, enlazada desde el formulario y el pie de página.
- **Contacto directo**: botón de WhatsApp y línea de emergencias visible en todas las páginas.
- **SEO técnico**: metadatos por página, imagen Open Graph generada, `sitemap.xml`, `robots.txt` y datos estructurados de schema.org (`HomeAndConstructionBusiness`).
- **Accesibilidad**: navegación por teclado, foco visible, menú que se cierra con Escape, áreas táctiles de 44 px o más, enlace para saltar al contenido y animación desactivada con `prefers-reduced-motion`.
- **Seguridad**: Content Security Policy, HSTS, protección contra clickjacking, sin datos personales en los logs, secretos solo en variables de entorno y 0 dependencias vulnerables. Detalle completo en **[AUDITORIA.md](AUDITORIA.md)**.

## Decisiones de diseño
| | |
|---|---|
| Concepto | "Plano técnico": la estética de un plano de ingeniería, el lenguaje visual del cliente |
| Tipografía | Barlow Condensed para títulos y Barlow para el texto (una sola familia inspirada en señalización vial) |
| Color | Papel de dibujo `#F1F3F0`, tinta `#13233A`, trazo de plano `#3D6A99` y naranja de señalización `#C8410F`, reservado para emergencias y referencias |
| Animación | Una sola: el plano se dibuja al cargar la portada |

## Stack
| Capa | Tecnología | Por qué |
|---|---|---|
| Frontend | **Next.js 16 (React 19) + TypeScript** | Páginas estáticas rápidas, buen SEO y despliegue gratuito en Vercel |
| Estilos | **Tailwind CSS 4** | Tokens de diseño en un solo lugar (`globals.css`) |
| Backend | **Server Actions de Next.js** | Procesa el formulario sin montar un servidor aparte |
| Validación | **Zod 4** | Reglas tipadas, compartidas entre el formulario y el servidor |
| Pruebas | **Vitest + Playwright + axe** | 23 pruebas unitarias y 46 de navegador (escritorio y celular): enlaces, SEO, rendimiento, teclado, sin JavaScript y accesibilidad WCAG 2.1 AA |
| Anti-bots | **Cloudflare Turnstile** (opcional) | Verificación sin acertijos para la mayoría de personas |
| Correo | **Resend** (opcional) | Envía las solicitudes al correo de la empresa |

## Adaptarlo a un cliente
- **Contenido**: casi todo está en **`src/lib/site.ts`**: textos, servicios, proyectos, cifras, teléfono y WhatsApp.
- **Colores y tipografía**: `src/app/globals.css` (bloque `@theme`) y `src/app/layout.tsx`.
- **Ilustración**: `src/components/PlantDrawing.tsx`, el plano de la portada.

## Ejecutar en local
Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Comando | Qué hace |
|---|---|
| `npm test` | Pruebas unitarias (Vitest) |
| `npm run test:e2e` | Pruebas de navegador y de accesibilidad (Playwright; compila el sitio). La primera vez: `npx playwright install chromium` |
| `npm run lint` | Análisis estático (ESLint) |
| `npm run build` | Build de producción |
| `npm start` | Sirve el build |

## Variables de entorno
Copia `.env.example` como `.env.local`. **Ninguna es obligatoria:** sin `RESEND_API_KEY`, el formulario funciona en *modo demo*, es decir, valida y registra la solicitud en el log del servidor.

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública (canonical, sitemap, Open Graph) |
| `RESEND_API_KEY` | API key de Resend para enviar correos |
| `CONTACT_TO_EMAIL` | Correo que recibe las solicitudes |
| `CONTACT_FROM_EMAIL` | Remitente verificado (opcional) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Activan Cloudflare Turnstile en el formulario |

## Desplegar en Vercel
1. Sube el repositorio a GitHub.
2. En [vercel.com](https://vercel.com), entra a **Add New Project** e importa el repositorio.
3. Agrega `NEXT_PUBLIC_SITE_URL` (y, si quieres, las variables de Resend) y pulsa **Deploy**.

## Estructura
```
src/
  app/
    page.tsx                 Portada
    servicios/ proyectos/ nosotros/
    contacto/                Página, formulario (cliente) y Server Action
    opengraph-image.tsx      Imagen para compartir en redes
    icon.svg, sitemap.ts, robots.ts
  components/                Header, Footer, Logo, PlantDrawing, filas de servicio y casos
  lib/
    site.ts                  Contenido editable
    contact-schema.ts        Reglas de validación (Zod)
    contact.ts               Lógica del formulario, límite de envíos y envío por Resend
    *.test.ts                Pruebas
```

## Limitaciones y próximos pasos
- El límite de envíos vive en la memoria del servidor; en Vercel es un freno básico. Para producción conviene Upstash Rate Limit o Cloudflare Turnstile.
- No tiene panel administrativo: el contenido se edita en `site.ts`. Una segunda versión podría usar un CMS como Sanity o Payload.
- Faltan fotos reales del cliente: el plano funciona como ilustración principal y las fotos se agregarían con `next/image`.
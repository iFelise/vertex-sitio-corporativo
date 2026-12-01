# VERTEX: sitio web corporativo

Sitio corporativo para una empresa de mantenimiento industrial, instalaciones eléctricas y obra civil en Medellín, diseñado para convertir visitas en solicitudes de visita técnica.

> **Proyecto demostrativo.** VERTEX Ingeniería & Mantenimiento es una empresa ficticia; los datos, los casos y los testimonios son de ejemplo.

## El reto

Las empresas de servicios técnicos suelen depender de recomendaciones y redes sociales. Les falta un lugar propio donde explicar qué hacen, mostrar resultados medibles y recibir solicitudes completas, en lugar de mensajes sueltos por WhatsApp.

El sitio resuelve tres necesidades:

- **Explicar los servicios** de forma clara para un jefe de mantenimiento o un gerente de planta.
- **Generar confianza** con casos medidos, tiempos de respuesta y certificaciones.
- **Recibir solicitudes listas para cotizar**, con los datos necesarios desde el primer contacto.

## Funcionalidades

**Contenido y navegación**
- Portada con un plano técnico animado de una planta industrial: cada letra (A–F) señala el equipo que atiende cada servicio, y la lista de servicios usa las mismas letras.
- Cajetín del plano con los datos clave de la empresa: cobertura, respuesta a emergencias, plazo de cotización y años de operación.
- Páginas de servicios, proyectos (con el problema, la solución y el resultado medido), empresa y contacto.
- Política de tratamiento de datos personales según la Ley 1581 de 2012.
- Botón de WhatsApp y línea de emergencias visibles en todo el sitio.

**Formulario de cotización**
- Validación en el servidor, con un resumen de errores enlazado a cada campo y el foco movido al resultado.
- Defensa contra spam en capas: campo trampa, control de tiempo de llenado, límite de envíos por IP y verificación opcional con Cloudflare Turnstile.
- Envío de las solicitudes por correo con Resend.
- Funciona incluso con JavaScript desactivado.

**SEO**
- Metadatos y URL canónica por página, imagen para redes sociales generada automáticamente, `sitemap.xml`, `robots.txt` y datos estructurados de schema.org (`HomeAndConstructionBusiness`).

## Diseño

| | |
|---|---|
| Concepto | **Plano técnico**: la estética de un plano de ingeniería, el lenguaje visual del propio cliente |
| Tipografía | Barlow Condensed para títulos y Barlow para el texto, una familia inspirada en la señalización vial |
| Color | Papel de dibujo `#F1F3F0`, tinta `#13233A`, trazo de plano `#3D6A99` y naranja de señalización `#C8410F`, reservado para emergencias y referencias |
| Movimiento | Una sola animación: el plano se dibuja al cargar la portada, y se desactiva si el usuario prefiere menos movimiento |

## Tecnologías

| Capa | Tecnología | Motivo |
|---|---|---|
| Frontend | Next.js 16 (React 19) y TypeScript | Páginas estáticas rápidas y buen posicionamiento en buscadores |
| Estilos | Tailwind CSS 4 | Sistema de diseño centralizado en tokens |
| Backend | Server Actions de Next.js | Procesa el formulario sin un servidor aparte |
| Validación | Zod 4 | Reglas tipadas y compartidas entre el formulario y el servidor |
| Pruebas | Vitest, Playwright y axe | Pruebas unitarias, de navegador y de accesibilidad |
| Integraciones | Resend y Cloudflare Turnstile | Envío de correos y verificación anti-bots |

## Calidad

- **Pruebas automatizadas:** 23 pruebas unitarias y 46 de navegador, en escritorio y celular. Cubren enlaces, SEO, rendimiento, navegación con teclado, el formulario con y sin JavaScript, y casos límite.
- **Accesibilidad:** cumple WCAG 2.1 AA según la auditoría automática, con navegación por teclado, foco visible y áreas táctiles de 44 px o más.
- **Rendimiento:** carga principal en menos de 2,5 s, sin saltos de diseño (CLS por debajo de 0,1) y menos de 1 MB por página.
- **Seguridad:** Content Security Policy, HSTS, protección contra clickjacking, sin datos personales en los registros del servidor y 0 dependencias vulnerables. El análisis completo está en [AUDITORIA.md](AUDITORIA.md).

## Arquitectura

```
src/
  app/          Páginas, formulario de contacto (Server Action), SEO e imagen para redes
  components/   Encabezado, pie de página, logo, plano animado y tarjetas
  lib/          Contenido del sitio, validación y lógica del formulario, con sus pruebas
e2e/            Pruebas de navegador y accesibilidad
```

Todo el contenido (servicios, casos, cifras y datos de contacto) está centralizado en un solo archivo, separado de los componentes, para poder adaptar el sitio a otra empresa sin tocar el diseño.

## Alcance

Para una versión en producción con un cliente real, los siguientes pasos serían:

- Fotografías reales de los trabajos de la empresa.
- Un panel o CMS para que la empresa edite su contenido.
- Un límite de envíos compartido entre servidores, por ejemplo con Upstash.

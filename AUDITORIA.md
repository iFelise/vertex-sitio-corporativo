# Auditoría de seguridad y calidad: VERTEX

**Fecha:** 30 de noviembre de 2026
**Alcance:** todo el código de `src/`, la configuración (`next.config.ts`, `package.json`, `.env.example`) y las dependencias.
**Carga supuesta:** sitio corporativo de una empresa mediana, con decenas a cientos de visitas al día y pocas solicitudes de contacto.
**Métodos:** modelado de amenazas STRIDE, revisión OWASP Top 10, búsqueda de secretos, auditoría de calidad del código, `npm audit`, pruebas unitarias (Vitest), pruebas de navegador (Playwright) y auditoría de accesibilidad automática (axe, WCAG 2.1 AA).

## Resumen

| Resultado | |
|---|---|
| Secretos en el código | Ninguno. Las claves solo se leen desde variables de entorno |
| Dependencias vulnerables | 0 (`npm audit`) |
| Hallazgos | 9, todos corregidos |
| Pruebas | 23 unitarias + 46 de navegador (escritorio y celular): todas pasan, también al repetirlas |
| Accesibilidad | 0 problemas serios o críticos en las 6 páginas (axe, WCAG 2.1 AA) |

## Superficie de ataque (STRIDE)

El sitio es estático, salvo **un punto de entrada**: el formulario de contacto (Server Action), que recibe datos personales y puede enviarlos por correo con Resend.

| Amenaza | Control |
|---|---|
| **Suplantación** (enviar desde otro sitio, CSRF) | Next.js compara el `Origin` en cada Server Action; CSP con `form-action 'self'` |
| **Manipulación** de datos | Validación en el servidor con Zod: tipos, longitudes, lista cerrada de servicios y teléfono con 7 a 15 dígitos |
| **Repudio** | Log mínimo de cada solicitud, sin datos personales |
| **Fuga de información** | Errores genéricos al usuario, sin cabecera `X-Powered-By`, sin datos personales en los logs (Ley 1581) |
| **Denegación de servicio / spam** | Campo trampa, trampa de tiempo, límite por IP y Cloudflare Turnstile opcional |
| **Elevación de privilegios** | No aplica: no hay usuarios, sesiones ni panel de administración |
| **Inyección (XSS)** | React escapa todo el contenido; el JSON-LD se escapa (`<` → `<`); la CSP bloquea scripts de otros dominios |
| **Clickjacking** (meter el sitio dentro de otra página) | `X-Frame-Options: DENY` y `frame-ancestors 'none'` |

## Hallazgos y correcciones

### Seguridad
1. **Faltaba una política de contenido (CSP) y HSTS.** Si alguien lograba inyectar un script, el navegador lo habría ejecutado.
   **Corregido:** se agregaron CSP, `Strict-Transport-Security`, `Cross-Origin-Opener-Policy` y una `Permissions-Policy` más estricta (`next.config.ts`).
2. **El límite por IP se podía saltar** cambiando la cabecera `X-Forwarded-For`, que el cliente controla.
   **Corregido:** ahora se usa primero `x-real-ip`, que pone la plataforma, o la última IP de la cadena (`contacto/actions.ts`).
3. **El log del modo demo guardaba nombre y correo.** Son datos personales en los registros del servidor (Ley 1581).
   **Corregido:** el log solo registra el servicio pedido (`lib/contact.ts`). Hay una prueba que lo verifica.
4. **La única defensa contra bots era el campo trampa.**
   **Corregido:** se agregaron una trampa de tiempo (menos de 2,5 s para llenar el formulario es sospechoso) y **Cloudflare Turnstile** opcional, que se activa con dos variables de entorno. Si Cloudflare no responde, la verificación falla cerrada: pide reintentar en vez de dejar pasar. Se probó de punta a punta con las claves de prueba de Cloudflare.

### Errores
5. **El teléfono aceptaba `(((---)))`.** La expresión regular permitía símbolos sin ningún dígito.
   **Corregido:** ahora se exigen de 7 a 15 dígitos reales (norma E.164).
6. **La trampa de tiempo ocultaba errores reales** (lo detectaron las pruebas de navegador). Quien enviaba el formulario vacío muy rápido veía “Solicitud enviada” en lugar de los errores, y la solicitud se perdía.
   **Corregido:** la trampa va después de validar y nunca finge un envío: pide revisar y reenviar, y conserva lo escrito.

### Escala
7. **El límite por IP guardaba cada IP para siempre.** Con mucho tráfico distinto, la memoria del servidor crecía sin fin.
   **Corregido:** máximo 5.000 IP; se limpian las vencidas y, si no alcanza, las más antiguas.

### Código sobrante y datos duplicados
8. **La variante de botón `signal` no se usaba en ninguna parte.** **Eliminada.**
9. **“14 años” estaba escrito a mano** mientras el año de fundación vivía en otro lugar; se habría desactualizado en enero.
   **Corregido:** la cifra se reemplazó por el número de servicios, calculado desde los datos.

## Limitaciones conocidas (decisiones, no errores)
- **El límite por IP vive en la memoria de cada servidor.** En Vercel cada instancia tiene su propio contador. Es un freno básico; para un cliente real con mucho tráfico conviene Upstash Rate Limit, y Turnstile ya cubre la parte de bots.
- **La CSP usa `'unsafe-inline'` para scripts.** Las páginas son estáticas y Next.js necesita scripts en línea; quitarlo exige un *nonce* por petición, lo que obliga a renderizar en cada visita y hace el sitio más lento. Es un intercambio aceptado para un sitio sin usuarios ni sesiones.
- **HSTS solo tiene efecto en producción con HTTPS** (Vercel lo da por defecto).

## Cómo repetir esta auditoría
```bash
npm audit             # dependencias
npm test              # 23 pruebas unitarias
npm run test:e2e      # 46 pruebas de navegador + accesibilidad (compila el sitio)
npm run lint
```

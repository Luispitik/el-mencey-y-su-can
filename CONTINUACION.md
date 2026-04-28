# Prompt de continuación — Auditoría integral (sesión 4)

> Pega este prompt entero al inicio de una sesión nueva de Claude Code para retomar.
> El objetivo de esta sesión es **auditar la web antes de pasarla al cliente**: seguridad, funcionamiento, SEO y LLMO. NO se añaden features nuevas.

---

## PROMPT (copia desde aquí)

Vas a hacer una **auditoría integral pre-entrega** de la web Next.js 16 de Ortomascotas El Mencey y Su Can en:

`C:\Users\luis\OneDrive\Desktop\Claude Code\webs-clientes\El Mencey y su can\el-mencey-y-su-can-web\`

**Antes de tocar nada, lee estos archivos en orden** (no los re-leas si ya están en contexto):

1. `el-mencey-y-su-can-web/CLAUDE.md` — arquitectura del subproyecto.
2. `el-mencey-y-su-can-web/CONTINUACION.md` (este archivo).
3. `el-mencey-y-su-can-web/middleware.ts` — gate de auth global.
4. `el-mencey-y-su-can-web/src/lib/supabase/middleware.ts` — implementación del gate.
5. `el-mencey-y-su-can-web/src/app/admin/actions.ts` y `src/app/admin/catalog/actions.ts` — server actions con `requireUser()`.
6. `el-mencey-y-su-can-web/src/app/contact-actions.ts` — server action de envío Resend.
7. `el-mencey-y-su-can-web/supabase/migrations/0001_init.sql` y `0002_catalog.sql` — schema + RLS.
8. `el-mencey-y-su-can-web/public/llms.txt`, `public/llms-full.txt`, `public/identity.json` — LLMO.
9. `el-mencey-y-su-can-web/src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts` — SEO base.

## Estado del proyecto al arrancar esta sesión

**Web pública (Fases 1–5)** completa con build verde. Hero con foto real, sección Empatía sin numerales narrativos, catálogo filtrable por necesidad (9 problemas + 6 productos en Supabase con fallback estático en `src/lib/catalog.ts`), Mencey/taller con foto `IMG_20230221_135456 (1).jpg`, Casos con vídeo `coker-en-monte.mp4`, FAQ sin "01-05", contacto con form que llama a Resend.

**Admin panel** con login Supabase (email+pwd, solo Juan Antonio), CRUD de posts y galería, y CRUD completo de catálogo (`/admin/catalog` listado, `/admin/catalog/products/new`, `/admin/catalog/products/[id]/edit`, `/admin/catalog/problems`). Server actions con `requireUser()` como tercer gate.

**Supabase** ejecutado: `0001_init.sql` (posts, gallery, bucket `media`) + `0002_catalog.sql` (catalog_problems, catalog_products, catalog_product_problems con RLS, seed inline de 9 problemas + 6 productos + 17 pivot rows).

**Resend** integrado: form contacto envía email a `Elmenceyysucan@gmail.com` con HTML formateado y `replyTo` al visitante. Test end-to-end pasado en sandbox (envío real OK tras normalizar el destinatario a minúsculas — Resend sandbox era case-sensitive). FROM actual: `onboarding@resend.dev`. Para producción con remitente personalizado se necesita verificar dominio en Resend.

**Logo cliente** integrado en Header y Footer (`/public/logo.jpg`).

**SEO/LLMO** base: `public/llms.txt`, `llms-full.txt`, `identity.json`, `robots.ts`, `sitemap.ts`, JSON-LD LocalBusiness en `layout.tsx`.

**Lo que falta hacer ANTES de la auditoría**: nada. Esta sesión es solo auditar.

**Lo que NO está hecho todavía** (fuera de scope de esta sesión, no lo abordes):
- Admin para hero/stats/citas/FAQ.
- `git init` + GitHub + Vercel + registro en Mission Control.
- Verificar dominio en Resend para FROM personalizado.

## Decisiones cerradas (NO re-preguntar)

- Diseño limpio sin "guion narrativo" (sin numerales romanos, sin "Capítulo X", sin "01-05" en FAQ).
- Buyer persona "Laura" es interno del operador, NO aparece en la web.
- Catálogo filtrable por problema (9 chips OR), ya está en Supabase con fallback estático.
- Form contacto envía Resend → buzón Juan Antonio. WhatsApp sigue como botón flotante separado.
- Admin único: Juan Antonio (`Elmenceyysucan@gmail.com`).
- Combo P4+P1 (Fraunces + Inter, ivory + carbón + accent `#F37A24`).
- Logo: `/public/logo.jpg`.
- Stack: Next.js 16 + React 19 + Tailwind + Framer Motion + Supabase (SSR + RLS) + Resend + Vercel.

## Plan de auditoría — 4 bloques en este orden

Pide confirmación al usuario tras cada bloque antes de continuar al siguiente. Reporta hallazgos como **OK / Warning / Critical** y propone fix concreto para cada Critical/Warning.

### Bloque 1 — Auditoría de seguridad

Revisa con foco en OWASP Top 10 + secretos + RLS. Para cada hallazgo, indica archivo:línea y propuesta de fix.

**Checks obligatorios**:
- [ ] **Secretos**: ¿hay credenciales hardcodeadas? Grep `RESEND_API`, `SUPABASE`, `SERVICE_ROLE`, `password`, claves privadas. Verificar que `.env.local` NO está commiteado (no hay git aún, pero el `.gitignore` debe contemplarlo de inicio).
- [ ] **RLS**: lee `0001_init.sql` y `0002_catalog.sql`. ¿Hay policy `USING (true)` peligrosa? ¿anon puede escribir en alguna tabla? ¿hay alguna tabla sin RLS habilitada? ¿el bucket `media` tiene policies correctas (anon read OK, anon write NO)?
- [ ] **Auth gates**: el patrón es 3 gates (register → no aplica, OAuth callback, middleware) + `requireUser()` en cada server action. Revisa todas las server actions de `admin/actions.ts` y `admin/catalog/actions.ts` y confirma que TODAS llaman a `requireUser()` antes de operar.
- [ ] **Escape de HTML**: `contact-actions.ts` tiene `escapeHtml()`. ¿Se aplica a TODOS los valores dinámicos del template? ¿Hay otros sitios donde se inyecte HTML del usuario sin escapar?
- [ ] **Inyección Supabase**: ¿alguna server action concatena strings en queries en lugar de usar el query builder parametrizado?
- [ ] **CSRF**: server actions de Next 16 ya están protegidas, pero revisa que no hay endpoints API expuestos sin auth.
- [ ] **Open redirects**: `src/app/api/auth/callback/route.ts` — ¿valida el `next` redirect contra origen propio?
- [ ] **Rate limiting**: el form de Resend NO tiene rate limit. Anota como Warning con propuesta concreta (Upstash / IP-based simple).
- [ ] **Validación de inputs**: `contact-actions.ts` valida no-empty pero no longitud máxima ni formato email. Anota.
- [ ] **Headers de seguridad**: `next.config.ts` — ¿hay CSP, X-Frame-Options, Strict-Transport-Security? Si no, propón set mínimo.
- [ ] **Permisos de Storage**: las imágenes subidas vía admin van al bucket `media`. ¿Cualquier `authenticated` puede borrar/sobrescribir imágenes ajenas? (relevante si en el futuro hay más usuarios).

### Bloque 2 — Auditoría de funcionamiento

Levanta el preview con preview MCP `name: "el-mencey-dev"` (config en `.claude/launch.json`). Si el server ya está corriendo en preview_list, reusarlo.

**Checks**:
- [ ] `npm run build` y `npm run typecheck` ambos verdes. Capturar warnings.
- [ ] **Web pública**:
  - [ ] Home `/` carga sin errores de consola.
  - [ ] Hero, Empatía, Catálogo, Mencey, Casos, FAQ, Contacto, Footer renderizan.
  - [ ] Catálogo: 9 chips filtran 6 productos. Combinación sin match → empty state. Limpiar filtros restaura grid.
  - [ ] Form contacto: campos vacíos → mensaje de error. Datos válidos → submit → estado de éxito (NO ejecutes envío real sin autorización del usuario; basta con revisar que el código del action funciona y la UI cambia).
  - [ ] Botón flotante WhatsApp con `wa.me/...` correcto.
  - [ ] Header sticky con logo, nav y CTA.
  - [ ] Footer con datos de contacto y logo.
- [ ] **Blog**: `/blog` y `/blog/[slug]`. Si vacío, empty state.
- [ ] **Admin** (login con cuenta de Juan Antonio si el usuario te da credenciales, o solo verifica el flujo sin login):
  - [ ] `/admin` redirige a login si no hay sesión.
  - [ ] `/admin/catalog` lista productos.
  - [ ] Crear/editar producto: form funciona, image uploader funciona.
  - [ ] `/admin/catalog/problems` lista y permite crear.
- [ ] **Fallback de catálogo**: bloquea temporalmente `getCatalog` (renombra var de env Supabase o fuerza throw) → la home sigue mostrando 6 productos del dataset estático.
- [ ] **Responsive**: probar 375px (mobile), 768px (tablet), 1280px (desktop) con `preview_resize`.
- [ ] **Lighthouse local**: si es viable, anotar Performance, Accessibility, Best Practices, SEO.

### Bloque 3 — Auditoría SEO

**Checks**:
- [ ] `metadata` en `src/app/layout.tsx` y por página: title, description, openGraph, twitter, canonical.
- [ ] `sitemap.xml` (`src/app/sitemap.ts`) incluye todas las rutas relevantes (home, blog index, posts publicados).
- [ ] `robots.txt` (`src/app/robots.ts`) permite home y blog, bloquea `/admin/*` y `/api/*`.
- [ ] **JSON-LD LocalBusiness**: presente en layout, schema válido (validar con Schema.org Validator si es posible — al menos revisar manualmente que tiene `@type`, `name`, `address`, `telephone`, `geo`, `openingHoursSpecification`).
- [ ] **JSON-LD Product**: ¿el catálogo expone productos con schema Product? Si no, anotar como mejora.
- [ ] **JSON-LD FAQPage**: ¿la sección FAQ tiene schema? Si no, anotar.
- [ ] **Headings**: 1 solo H1 por página, jerarquía coherente H2→H3.
- [ ] **Alt text**: todas las `<Image>` tienen `alt` descriptivo (no vacío, no genérico tipo "imagen").
- [ ] **Open Graph**: hay `og:image` configurado y existe el archivo.
- [ ] **Performance**: imágenes en `/public/imgs_videos/` ¿están comprimidas? ¿hay alguna >1MB? Si sí, anotar para optimizar.
- [ ] **URLs**: limpias, sin parámetros, sin trailing slash inconsistente.
- [ ] **Idioma**: `<html lang="es">` configurado.
- [ ] **Mobile-friendly**: viewport meta correcto (Next 16 lo gestiona, verificar).

### Bloque 4 — Auditoría LLMO (LLM Optimization)

LLMO = optimización para que ChatGPT/Claude/Perplexity puedan citar la web cuando alguien pregunta por ortopedia canina en Tenerife.

**Checks**:
- [ ] `public/llms.txt`: existe, tiene secciones claras (Quién, Qué hace, Cómo contactar), es plain text legible por LLM.
- [ ] `public/llms-full.txt`: existe, contenido más extenso con FAQ, productos, casos, ubicación.
- [ ] `public/identity.json`: existe, contiene datos estructurados (nombre, sector, ubicación, servicios, contacto).
- [ ] **Coherencia**: los datos en llms.txt, llms-full.txt, identity.json, JSON-LD del layout y `siteConfig` están sincronizados (mismo email, mismo teléfono, misma dirección).
- [ ] **Información citable**:
  - [ ] Cifras concretas (7-10 días fabricación, 95% adaptación primera sesión, 100% Tenerife, 8 islas).
  - [ ] Diferenciadores (artesanía local, colaboración con veterinarios, ajuste anatómico real).
  - [ ] Casos de uso por problema (displasia, hernia, amputación, etc.).
- [ ] **Discoverability**: ¿el dominio de producción se va a referenciar desde algún sitio externo (Google Business, redes sociales)? Si no, anotar como pendiente.
- [ ] **No-cloak**: el contenido que ven los LLMs (llms.txt) y el que ven los usuarios (HTML) coinciden — sin engaño.

## Formato de entrega de la auditoría

Tras completar los 4 bloques, genera un único informe en formato markdown con:

1. **Resumen ejecutivo** (3 líneas: estado general OK/Warning/Critical y top-3 acciones).
2. **Hallazgos por bloque** con tabla `Severidad | Descripción | Archivo:línea | Fix propuesto`.
3. **Acciones recomendadas priorizadas** (P0 = bloquea entrega, P1 = corregir antes de dominio propio, P2 = mejora futura).
4. **Quick wins** (cosas que se pueden arreglar en <30 min).

Guarda el informe en `el-mencey-y-su-can-web/AUDIT-2026-04-28.md` (o la fecha del día) y ofrece al usuario aplicar los fixes de P0 inmediatamente si confirma.

## Memoria del proyecto

Hay memoria persistente del proyecto en `C:\Users\luis\.claude\projects\C--Users-luis-OneDrive-Desktop-Claude-Code-webs-clientes-El-Mencey-y-su-can\memory\`. Lee `MEMORY.md` antes de arrancar — tiene los logs de sesiones previas y decisiones. Si la auditoría descubre algo digno de recordar para futuras sesiones (gotcha técnico, decisión arquitectónica, etc.) actualiza `MEMORY.md`.

## Restricciones de la sesión

- **NO** modifiques código sin reportar el hallazgo primero.
- **NO** ejecutes `npm install`, `git init`, ni nada que cambie el estado del repo sin pedir permiso.
- **NO** envíes emails reales (solo revisa el código del action).
- **NO** abras puertos ni servicios nuevos.
- **SÍ** puedes leer todo lo que quieras, ejecutar `npm run build`/`typecheck`, y arrancar el preview server existente.

Cuando termines de leer este prompt, confirma que entiendes el plan, lista los 4 bloques y arranca con el Bloque 1 (Seguridad).

---

## (final del prompt — copia hasta aquí)

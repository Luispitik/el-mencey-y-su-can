# Web Ortomascotas El Mencey y Su Can

Web corporativa + admin panel para Juan Antonio (fabricante de ortopedia canina a medida en Santa Cruz de Tenerife).

## Cliente

- **Marca:** Ortomascotas El Mencey y Su Can
- **Contacto:** Juan Antonio · Elmenceyysucan@gmail.com · WhatsApp 633 835 262
- **Taller:** Ctra General del Sur KM8, Santa Cruz de Tenerife (La Gallega)
- **Sector:** Ortopedia animal a medida (sillas de ruedas, prótesis, arneses, protectores)
- **Cliente ideal ("Laura"):** cuidadora cansada que necesita calidez + autoridad técnica
- **Tagline:** "Porque su libertad no tiene precio."
- **Brief original:** `../Estructura y Textos Web Juan Antonio.md`
- **Logo:** `../Image20260428112039.jpg` (huella naranja con dos perros)

## Design system aplicado (combo P4 + P1)

- **Paleta:** Ivory `#FEFCF8` + naranja `#F37A24` (logo) + carbón `#2D2517` + arena `#E5DCC8` + brick `#B85416`
- **Tipografía:** Fraunces (display, warm serif italic) + Inter (body sans)
- **Layout hero:** Asimétrico 60/40 imagen+texto (estilo magazine)
- **Vibe:** Editorial Magazine Storytelling con calidez artesanal · capítulos numerados I·II·III·IV·V·VI

Referencia visual: `../propuesta-final-interactiva.html`.

## Stack

- Next.js 16 + React 19 + Tailwind CSS + Framer Motion
- Supabase (Auth + Postgres + Storage) — solo para admin panel (blog + galería)
- Deploy: Vercel → `el-mencey-y-su-can.vercel.app` (dominio propio en fase posterior)

## Arquitectura

```
src/
├── app/
│   ├── (public)/        Web pública (SSG-friendly)
│   │   ├── page.tsx                Home con 8 secciones del brief
│   │   ├── blog/page.tsx           Listing posts publicados (lee Supabase)
│   │   └── blog/[slug]/page.tsx    Detalle post (markdown render)
│   ├── admin/            Panel privado (auth Supabase)
│   │   ├── login/page.tsx
│   │   ├── page.tsx                Dashboard
│   │   ├── posts/                  CRUD posts
│   │   └── gallery/                Upload imágenes por sección
│   └── api/auth/callback/route.ts  Supabase auth callback
├── components/
│   ├── site/             Componentes web pública (Header, Hero, Empatia, etc.)
│   ├── admin/            Componentes admin (Editor, ImageUploader, etc.)
│   └── ui/               Primitivas (Button, Input, etc.)
├── lib/
│   ├── supabase/         Clients (browser, server, middleware)
│   ├── site-config.ts    Constantes globales (datos cliente, colores, etc.)
│   └── utils.ts          Helpers (cn, formatDate)
└── middleware.ts         Protege /admin/*

supabase/
└── migrations/0001_init.sql   SQL para crear tablas + RLS + bucket
```

## Funcionalidades

### Web pública (estática)
- Home con las 8 secciones del brief: Hero, Empatía, Catálogo (tabs Ortomascotas/Su Can), Mencey, Casos, FAQ, Contacto, Footer
- Blog público con MD rendering
- Form contacto → WhatsApp directo (sin backend, sin Resend)
- Botón flotante WhatsApp con animación pulse
- SEO+LLMO obligatorio: llms.txt, llms-full.txt, identity.json, sitemap.xml, robots.txt, JSON-LD

### Admin panel (`/admin`, protegido por Supabase Auth)
- Login email + password (solo Juan Antonio — usuario único)
- CRUD de posts: crear, editar, publicar/despublicar, borrar
- Subida de imágenes a Supabase Storage para galería del sitio (hero, taller, casos)
- Vista preview antes de publicar

## Convenciones

- Comunicación con cliente: español. Código y commits: inglés.
- Conventional commits + branch prefixes (feat/, fix/, chore/).
- RLS obligatoria en Supabase (passive rule del operador).
- 3 gates de auth: register page (no aplica, no hay register público), OAuth callback, middleware.
- Copyright dinámico siempre `new Date().getFullYear()`.
- Variables sensibles en `.env.local` (nunca commit).
- No emojis en código/docs.

## Ejecución local

```bash
# 1. Instalar dependencias
cd "el-mencey-y-su-can-web"
npm install

# 2. Copiar template env y rellenar variables Supabase
cp .env.local.example .env.local
# Editar .env.local con NEXT_PUBLIC_SUPABASE_URL + ANON_KEY

# 3. Ejecutar SQL de Supabase (en SQL Editor del proyecto)
# Ver: supabase/migrations/0001_init.sql

# 4. Crear usuario admin de Juan Antonio (Auth → Users → Add user)
# email: Elmenceyysucan@gmail.com · password: temporal (luego él la cambia)

# 5. Dev
npm run dev
# → http://localhost:3000           web pública
# → http://localhost:3000/blog      blog
# → http://localhost:3000/admin     panel admin
```

## Próximos hitos

- [ ] Fase 1: Estructura base ✓
- [ ] Fase 2: Web pública (home + blog público)
- [ ] Fase 3: Supabase SQL + RLS + bucket
- [ ] Fase 4: Admin panel (login + posts CRUD + gallery)
- [ ] Fase 5: SEO + LLMO + deploy Vercel
- [ ] Recibir fotos reales de Juan Antonio (taller, perros con dispositivos, vídeo Lucho)
- [ ] Comprar dominio cuando Juan Antonio apruebe la web
- [ ] Apuntar dominio en Vercel
- [ ] Verificar Lighthouse > 90

## Brief estratégico (resumen)

Cliente ideal Laura: "estás cansada del esfuerzo físico de levantarlo y del agotamiento emocional de no saber si estás haciendo lo suficiente". El web debe transmitir calidez artesanal + autoridad técnica + identidad canaria. Diferenciador: fabricación propia en Tenerife, ajuste anatómico real, cercanía.

Servicios principales:
- **Ortomascotas (movilidad):** sillas de ruedas personalizadas, prótesis y órtesis
- **Su Can (bienestar):** arneses de soporte, protectores y botas

KPIs clave (data del brief):
- 7-10 días de fabricación (sin esperas de envío internacional)
- 95% adaptación en primera sesión
- Cobertura toda Canarias para Su Can; ortopedia a medida con cita en Tenerife

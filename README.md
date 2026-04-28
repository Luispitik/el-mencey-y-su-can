# Ortomascotas El Mencey y Su Can

Web corporativa con panel admin para gestión de blog y galería de imágenes.

> Construida con Next.js 16 + Tailwind + Supabase. Deploy en Vercel.

## Arranque rápido

```bash
npm install
cp .env.local.example .env.local      # Rellenar variables Supabase
# Ejecutar supabase/migrations/0001_init.sql en SQL Editor de Supabase
# Crear usuario admin desde Supabase → Auth → Users
npm run dev
```

URLs:
- Web pública: http://localhost:3000
- Blog: http://localhost:3000/blog
- Admin: http://localhost:3000/admin

## Para Juan Antonio (cuando esté en producción)

1. Entra en `https://el-mencey-y-su-can.vercel.app/admin/login`
2. Email + contraseña que te hayamos pasado
3. Desde el panel puedes:
   - **Blog:** crear posts, editarlos, publicar/despublicar
   - **Galería:** subir/cambiar fotos del taller, hero, casos de éxito

Si necesitas ayuda escribe a Luis.

## Stack

- Next.js 16, React 19, TypeScript
- Tailwind CSS + shadcn-style primitivas
- Framer Motion para animaciones
- Supabase (Auth, Postgres, Storage) — solo admin
- Deploy: Vercel

## Documentación interna

- `CLAUDE.md` — guía de arquitectura y convenciones
- `supabase/migrations/` — esquema de base de datos
- `../Estructura y Textos Web Juan Antonio.md` — brief estratégico original
- `../propuesta-final-interactiva.html` — referencia visual aprobada

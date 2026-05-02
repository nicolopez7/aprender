# Cursos Online

Plataforma de cursos online construida con Next.js.

## Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**

## Correr en local

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Estructura

- `app/page.tsx` — Landing page con SSR + client fetch
- `app/api/health/route.ts` — Health check endpoint

## Variables de entorno

Copiar `.env.example` a `.env.local` y completar los valores cuando se integre Supabase.

## Próximos pasos

1. **Supabase Auth** — Login con email/password y proveedores OAuth
2. **Modelo de datos** — Tablas para cursos, lecciones, inscripciones y progreso
3. **Storage de PDFs** — Supabase Storage para material descargable de los cursos

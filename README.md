# Recetas — Next.js (ES) CRUD

Proyecto mobile-first para gestionar y descubrir recetas. V1 se enfoca en ofrecer una receta aleatoria según filtros (ingredientes, tiempo de preparación, dificultad) con opción de pedir otra distinta.

Estado: V1 (scaffold + API y UI iniciales en progreso)

## Stack
- Next.js 14+ (App Router) + TypeScript
- Tailwind CSS
- PostgreSQL (vía Prisma)
- Redis (cache)
- Cloudflare R2 (imágenes)
- Resend (emails)
- Despliegue: Vercel

## Estructura
- src/ — código de la app
- tests/ — tests automatizados (Vitest)
- scripts/ — automatización
- .junie/ — metadatos
- docs/ — documentación adicional

## Versiones de herramientas
Se recomienda asdf. Ver `.tool-versions`.

## Variables de entorno
Copiar `.env.example` a `.env` y completar valores.

## Scripts
- npm run dev — entorno local
- npm run build — build de producción
- npm run start — iniciar en producción
- npm run lint — lint
- npm run format — formateo
- npm run test — ejecutar tests (Vitest)

## V1 — Funcionalidad
- Página principal en español, mobile-first.
- Filtros: ingredientes (lista separada por comas), tiempo (min), dificultad (fácil | media | difícil).
- Botón “Otra receta” para obtener otra aleatoria que cumpla filtros.

## Desarrollo local
1. npm install
2. Copia .env.example a .env y completa los valores.
3. npx prisma generate
4. npx prisma migrate dev --name init
5. npm run dev

## Despliegue en Vercel
- Configura variables de entorno en Vercel.
- Habilita Prisma con `postinstall` para generar cliente.

## Nota i18n
- Interfaz y contenidos en español.
- Nombres de tablas, columnas y código en inglés.

## Pendientes
- Implementar almacenamiento en R2 para imágenes de recetas.
- Integración Redis para cachear consultas de recetas.
- Emails (Resend) para notificaciones futuras.

# Nexo IA Empresarial

Aplicación Next.js App Router para un sistema operativo empresarial basado en agentes de IA. Incluye landing, dashboard, agentes por departamento, workflows, clientes, oportunidades, finanzas, tickets, configuración y una base Supabase lista para ejecutar.

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS v4
- Supabase PostgreSQL/Auth preparado
- Datos mock tipados para operar sin credenciales

## Setup

```bash
yarn install
cp .env.example .env
yarn dev
```

El servidor local queda en `http://localhost:3000`.

## Supabase

El schema está en `supabase/schema.sql` y la guía de ejecución en `supabase/README.md`.

Variables opcionales:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

Si esas variables están vacías, la interfaz funciona con `src/data/mocks/mock-data.ts`.

## Scripts

| Script | Propósito |
|--------|-----------|
| `yarn dev` | Servidor de desarrollo |
| `yarn build` | Build de producción |
| `yarn start` | Servir build de producción |
| `yarn lint` | ESLint |
| `yarn tsc --noEmit` | Verificación TypeScript |

## Documentación

El vault `obsidian/` sigue siendo la fuente de verdad del proyecto. Empieza por `obsidian/README.md`; las reglas duras para agentes están en `obsidian/workflows/ai-agent-guide.md`.

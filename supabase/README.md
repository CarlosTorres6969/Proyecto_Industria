# Supabase schema

Este directorio deja lista la base de datos PostgreSQL para el Sistema Operativo Empresarial basado en Agentes de IA.

## Tablas principales

- `organizations`: empresas que usan la plataforma.
- `profiles`: usuarios de la app; pueden vincularse a `auth.users` mediante `auth_user_id`.
- `departments`: áreas de negocio como Ventas, RRHH, Finanzas, Soporte, Marketing, Compras, Jurídico e Inventario.
- `agents`: agentes IA asignados a departamentos, con estado, autonomía y configuración.
- `agent_capabilities`: capacidades de cada agente.
- `workflows` y `workflow_steps`: procesos automatizados y sus pasos ordenados.
- `customers`, `opportunities`, `quotes`, `invoices` y `tickets`: operación comercial, financiera y de soporte.
- `tasks`, `agent_messages`, `documents`, `integrations`, `audit_logs` y `notifications`: coordinación interna, trazabilidad y extensiones.

## Relaciones

`organizations` es la raíz multiempresa. Los departamentos, agentes, clientes, workflows, integraciones y registros operativos pertenecen a una organización.

`departments` agrupa agentes. `agents` participa en capacidades, tareas, pasos de workflow, mensajes, tickets, documentos, cotizaciones y facturas.

`customers` se conecta con oportunidades, cotizaciones, facturas y tickets. `workflows` se descompone en `workflow_steps` y puede generar `tasks` y `agent_messages`.

## Cómo ejecutar

1. Crea un proyecto en Supabase.
2. Abre SQL Editor.
3. Copia el contenido de `supabase/schema.sql`.
4. Ejecuta el script completo.
5. Copia tus credenciales a `.env`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` solo si necesitas operaciones server-side confiables.

También puedes usar Supabase CLI:

```bash
supabase db reset
```

## MVP

Para el MVP conviene priorizar:

- `organizations`
- `profiles`
- `departments`
- `agents`
- `agent_capabilities`
- `workflows`
- `workflow_steps`
- `customers`
- `opportunities`
- `quotes`
- `invoices`
- `tickets`
- `tasks`
- `integrations`

## Versión futura

Pueden profundizarse después:

- `agent_messages` con threading y adjuntos.
- `candidates` con evaluaciones detalladas.
- `documents` con storage real y redlining.
- `audit_logs` con políticas de retención.
- `notifications` con preferencias por usuario y canales externos.

La interfaz actual funciona con `src/data/mocks/mock-data.ts` cuando las credenciales de Supabase están vacías.

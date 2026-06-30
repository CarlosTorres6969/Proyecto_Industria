-- Enterprise Agent OS schema for Supabase PostgreSQL.
-- Run this file in the Supabase SQL editor or through the Supabase CLI.

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  industry text not null,
  plan text not null default 'starter',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.organizations is 'Companies that use the AI agent operating system.';

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  auth_user_id uuid unique references auth.users(id) on delete set null,
  full_name text not null,
  role text not null,
  email text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is 'Application users, optionally linked to Supabase Auth users.';

create table if not exists public.departments (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  slug text not null,
  description text not null,
  status text not null default 'active' check (status in ('active', 'planning', 'paused')),
  lead_agent_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, slug)
);

comment on table public.departments is 'Business departments such as Sales, HR, Finance, Support, Marketing, Procurement, Legal, and Inventory.';

create table if not exists public.agents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  department_id uuid not null references public.departments(id) on delete cascade,
  name text not null,
  role text not null,
  description text not null,
  status text not null default 'active' check (status in ('active', 'paused', 'review')),
  autonomy_level text not null default 'medium' check (autonomy_level in ('low', 'medium', 'high')),
  config jsonb not null default '{}'::jsonb,
  last_activity_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.agents is 'AI agents assigned to a department with autonomy and runtime configuration.';

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'departments_lead_agent_id_fkey'
  ) then
    alter table public.departments
      add constraint departments_lead_agent_id_fkey
      foreign key (lead_agent_id) references public.agents(id) on delete set null;
  end if;
end;
$$;

create table if not exists public.agent_capabilities (
  id uuid primary key default gen_random_uuid(),
  agent_id uuid not null references public.agents(id) on delete cascade,
  name text not null,
  description text not null,
  confidence_score numeric(4, 3) not null default 0.800 check (confidence_score between 0 and 1),
  created_at timestamptz not null default now()
);

comment on table public.agent_capabilities is 'Skills an agent can execute, such as quote generation or contract review.';

create table if not exists public.workflows (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  department_id uuid not null references public.departments(id) on delete restrict,
  name text not null,
  description text not null,
  status text not null default 'draft' check (status in ('draft', 'running', 'paused', 'completed')),
  trigger text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.workflows is 'Automated business processes coordinated by one or more agents.';

create table if not exists public.workflow_steps (
  id uuid primary key default gen_random_uuid(),
  workflow_id uuid not null references public.workflows(id) on delete cascade,
  agent_id uuid not null references public.agents(id) on delete restrict,
  step_order integer not null check (step_order > 0),
  name text not null,
  status text not null default 'pending' check (status in ('pending', 'running', 'completed', 'blocked')),
  expected_output text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workflow_id, step_order)
);

comment on table public.workflow_steps is 'Ordered workflow actions and the agent responsible for each step.';

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  department_id uuid references public.departments(id) on delete set null,
  agent_id uuid references public.agents(id) on delete set null,
  assignee_profile_id uuid references public.profiles(id) on delete set null,
  workflow_id uuid references public.workflows(id) on delete set null,
  title text not null,
  status text not null default 'pending' check (status in ('pending', 'in_progress', 'completed', 'blocked')),
  priority text not null default 'medium' check (priority in ('low', 'medium', 'high', 'critical')),
  due_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.tasks is 'Human or agent tasks created by workflows, departments, or tickets.';

create table if not exists public.agent_messages (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  from_agent_id uuid not null references public.agents(id) on delete cascade,
  to_agent_id uuid not null references public.agents(id) on delete cascade,
  workflow_id uuid references public.workflows(id) on delete set null,
  task_id uuid references public.tasks(id) on delete set null,
  subject text not null,
  body text not null,
  created_at timestamptz not null default now()
);

comment on table public.agent_messages is 'Communication records between AI agents.';

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  contact_name text not null,
  email text not null,
  phone text not null,
  segment text not null,
  status text not null default 'lead' check (status in ('active', 'lead', 'at_risk')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.customers is 'Customer accounts and their main contact details.';

create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  owner_agent_id uuid not null references public.agents(id) on delete restrict,
  name text not null,
  stage text not null default 'prospecting' check (stage in ('prospecting', 'qualification', 'proposal', 'negotiation', 'won', 'lost')),
  amount numeric(14, 2) not null default 0,
  probability integer not null default 0 check (probability between 0 and 100),
  expected_close_date date not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.opportunities is 'Commercial opportunities managed by sales agents.';

create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  opportunity_id uuid not null references public.opportunities(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  agent_id uuid not null references public.agents(id) on delete restrict,
  quote_number text not null unique,
  status text not null default 'draft' check (status in ('draft', 'sent', 'accepted', 'rejected')),
  amount numeric(14, 2) not null default 0,
  valid_until date not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.quotes is 'Quotes generated by sales agents for customers and opportunities.';

create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  quote_id uuid references public.quotes(id) on delete set null,
  agent_id uuid not null references public.agents(id) on delete restrict,
  invoice_number text not null unique,
  status text not null default 'draft' check (status in ('draft', 'sent', 'paid', 'overdue')),
  amount numeric(14, 2) not null default 0,
  due_date date not null,
  issued_at date not null default current_date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.invoices is 'Invoices generated or tracked by finance agents.';

create table if not exists public.tickets (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  assigned_agent_id uuid not null references public.agents(id) on delete restrict,
  department_id uuid not null references public.departments(id) on delete restrict,
  subject text not null,
  status text not null default 'open' check (status in ('open', 'in_progress', 'resolved', 'escalated')),
  priority text not null default 'medium' check (priority in ('low', 'medium', 'high', 'critical')),
  sla_due_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.tickets is 'Support tickets handled by support agents.';

alter table public.tasks
  add column if not exists ticket_id uuid references public.tickets(id) on delete set null;

create table if not exists public.candidates (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  department_id uuid not null references public.departments(id) on delete restrict,
  assigned_agent_id uuid not null references public.agents(id) on delete restrict,
  full_name text not null,
  email text not null,
  position text not null,
  stage text not null default 'screening' check (stage in ('screening', 'interview', 'offer', 'rejected')),
  score integer not null default 0 check (score between 0 and 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.candidates is 'Candidates processed by HR agents.';

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  agent_id uuid not null references public.agents(id) on delete restrict,
  customer_id uuid references public.customers(id) on delete set null,
  opportunity_id uuid references public.opportunities(id) on delete set null,
  title text not null,
  document_type text not null check (document_type in ('contract', 'quote', 'report', 'legal', 'invoice')),
  status text not null default 'draft' check (status in ('draft', 'review', 'approved', 'archived')),
  storage_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.documents is 'Documents generated or reviewed by agents, including contracts, reports, quotes, and legal files.';

create table if not exists public.integrations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  provider text not null,
  status text not null default 'available' check (status in ('connected', 'available', 'needs_setup')),
  config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, name)
);

comment on table public.integrations is 'External systems such as WhatsApp, email, CRM, ERP, calendar, accounting, and inventory.';

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  profile_id uuid references public.profiles(id) on delete set null,
  agent_id uuid references public.agents(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

comment on table public.audit_logs is 'Important actions performed by users or agents.';

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  profile_id uuid references public.profiles(id) on delete cascade,
  agent_id uuid references public.agents(id) on delete set null,
  task_id uuid references public.tasks(id) on delete set null,
  title text not null,
  body text not null,
  status text not null default 'unread' check (status in ('unread', 'read')),
  created_at timestamptz not null default now()
);

comment on table public.notifications is 'Internal notifications for users and agents.';

create index if not exists profiles_organization_id_idx on public.profiles(organization_id);
create index if not exists departments_organization_id_idx on public.departments(organization_id);
create index if not exists agents_department_id_idx on public.agents(department_id);
create index if not exists agents_status_idx on public.agents(status);
create index if not exists workflows_status_idx on public.workflows(status);
create index if not exists workflow_steps_workflow_id_idx on public.workflow_steps(workflow_id);
create index if not exists agent_messages_to_agent_id_idx on public.agent_messages(to_agent_id);
create index if not exists customers_organization_id_idx on public.customers(organization_id);
create index if not exists opportunities_customer_id_idx on public.opportunities(customer_id);
create index if not exists opportunities_stage_idx on public.opportunities(stage);
create index if not exists quotes_opportunity_id_idx on public.quotes(opportunity_id);
create index if not exists invoices_status_idx on public.invoices(status);
create index if not exists tickets_status_priority_idx on public.tickets(status, priority);
create index if not exists candidates_department_id_idx on public.candidates(department_id);
create index if not exists documents_agent_id_idx on public.documents(agent_id);
create index if not exists tasks_status_priority_idx on public.tasks(status, priority);
create index if not exists integrations_status_idx on public.integrations(status);
create index if not exists audit_logs_created_at_idx on public.audit_logs(created_at desc);
create index if not exists notifications_profile_status_idx on public.notifications(profile_id, status);

drop trigger if exists set_organizations_updated_at on public.organizations;
drop trigger if exists set_profiles_updated_at on public.profiles;
drop trigger if exists set_departments_updated_at on public.departments;
drop trigger if exists set_agents_updated_at on public.agents;
drop trigger if exists set_workflows_updated_at on public.workflows;
drop trigger if exists set_workflow_steps_updated_at on public.workflow_steps;
drop trigger if exists set_customers_updated_at on public.customers;
drop trigger if exists set_opportunities_updated_at on public.opportunities;
drop trigger if exists set_quotes_updated_at on public.quotes;
drop trigger if exists set_invoices_updated_at on public.invoices;
drop trigger if exists set_tickets_updated_at on public.tickets;
drop trigger if exists set_candidates_updated_at on public.candidates;
drop trigger if exists set_documents_updated_at on public.documents;
drop trigger if exists set_tasks_updated_at on public.tasks;
drop trigger if exists set_integrations_updated_at on public.integrations;

create trigger set_organizations_updated_at before update on public.organizations
for each row execute function public.set_updated_at();
create trigger set_profiles_updated_at before update on public.profiles
for each row execute function public.set_updated_at();
create trigger set_departments_updated_at before update on public.departments
for each row execute function public.set_updated_at();
create trigger set_agents_updated_at before update on public.agents
for each row execute function public.set_updated_at();
create trigger set_workflows_updated_at before update on public.workflows
for each row execute function public.set_updated_at();
create trigger set_workflow_steps_updated_at before update on public.workflow_steps
for each row execute function public.set_updated_at();
create trigger set_customers_updated_at before update on public.customers
for each row execute function public.set_updated_at();
create trigger set_opportunities_updated_at before update on public.opportunities
for each row execute function public.set_updated_at();
create trigger set_quotes_updated_at before update on public.quotes
for each row execute function public.set_updated_at();
create trigger set_invoices_updated_at before update on public.invoices
for each row execute function public.set_updated_at();
create trigger set_tickets_updated_at before update on public.tickets
for each row execute function public.set_updated_at();
create trigger set_candidates_updated_at before update on public.candidates
for each row execute function public.set_updated_at();
create trigger set_documents_updated_at before update on public.documents
for each row execute function public.set_updated_at();
create trigger set_tasks_updated_at before update on public.tasks
for each row execute function public.set_updated_at();
create trigger set_integrations_updated_at before update on public.integrations
for each row execute function public.set_updated_at();

-- Example data.
insert into public.organizations (id, name, slug, industry, plan)
values ('00000000-0000-4000-8000-000000000001', 'Aurelia Operations Group', 'aurelia-operations', 'Servicios empresariales B2B', 'Enterprise')
on conflict (slug) do nothing;

insert into public.profiles (id, organization_id, full_name, role, email)
values
  ('00000000-0000-4000-8000-000000000101', '00000000-0000-4000-8000-000000000001', 'Ana Rivera', 'Directora de Operaciones', 'ana.rivera@aurelia.test'),
  ('00000000-0000-4000-8000-000000000102', '00000000-0000-4000-8000-000000000001', 'Diego Morales', 'Administrador de plataforma', 'diego.morales@aurelia.test')
on conflict (id) do nothing;

insert into public.departments (id, organization_id, name, slug, description, status)
values
  ('00000000-0000-4000-8000-000000000201', '00000000-0000-4000-8000-000000000001', 'Ventas', 'ventas', 'Prospección, oportunidades, cotizaciones y seguimiento comercial.', 'active'),
  ('00000000-0000-4000-8000-000000000202', '00000000-0000-4000-8000-000000000001', 'RRHH', 'rrhh', 'Atracción, evaluación y coordinación de talento.', 'active'),
  ('00000000-0000-4000-8000-000000000203', '00000000-0000-4000-8000-000000000001', 'Finanzas', 'finanzas', 'Facturación, cobranza, conciliación y análisis financiero.', 'active'),
  ('00000000-0000-4000-8000-000000000204', '00000000-0000-4000-8000-000000000001', 'Soporte', 'soporte', 'Atención de tickets, SLAs y escalaciones críticas.', 'active'),
  ('00000000-0000-4000-8000-000000000205', '00000000-0000-4000-8000-000000000001', 'Marketing', 'marketing', 'Campañas, contenido, segmentación y medición de demanda.', 'active'),
  ('00000000-0000-4000-8000-000000000206', '00000000-0000-4000-8000-000000000001', 'Compras', 'compras', 'Abastecimiento, proveedores, órdenes y condiciones comerciales.', 'active'),
  ('00000000-0000-4000-8000-000000000207', '00000000-0000-4000-8000-000000000001', 'Jurídico', 'juridico', 'Revisión contractual, cumplimiento y gestión documental.', 'active'),
  ('00000000-0000-4000-8000-000000000208', '00000000-0000-4000-8000-000000000001', 'Inventario', 'inventario', 'Existencias, reposición, anomalías y coordinación logística.', 'active')
on conflict (organization_id, slug) do nothing;

insert into public.agents (id, organization_id, department_id, name, role, description, status, autonomy_level, config, last_activity_at)
values
  ('00000000-0000-4000-8000-000000000301', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000201', 'Valeria', 'Agente comercial senior', 'Prioriza oportunidades, prepara cotizaciones y coordina seguimientos.', 'active', 'high', '{"approvalLimit": 50000, "channels": ["crm", "email"]}', now()),
  ('00000000-0000-4000-8000-000000000302', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000202', 'Mateo', 'Analista de talento IA', 'Analiza CVs, arma shortlists y coordina entrevistas iniciales.', 'active', 'medium', '{"scoringModel": "competencias"}', now()),
  ('00000000-0000-4000-8000-000000000303', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000203', 'Elena', 'Agente financiero', 'Genera facturas, detecta vencimientos y resume flujo de caja.', 'active', 'medium', '{"currency": "USD"}', now()),
  ('00000000-0000-4000-8000-000000000304', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000204', 'Nora', 'Agente de soporte crítico', 'Clasifica tickets, responde incidentes y escala riesgos de SLA.', 'review', 'high', '{"slaMinutes": 90}', now()),
  ('00000000-0000-4000-8000-000000000305', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000205', 'Luna', 'Agente de demanda', 'Diseña campañas, segmenta audiencias y recomienda contenido.', 'active', 'medium', '{"preferredChannels": ["email", "linkedin"]}', now()),
  ('00000000-0000-4000-8000-000000000306', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000206', 'Ian', 'Agente de compras', 'Compara proveedores, solicita cotizaciones y detecta ahorros.', 'paused', 'low', '{"requiresHumanApproval": true}', now()),
  ('00000000-0000-4000-8000-000000000307', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000207', 'Sofía', 'Agente jurídico', 'Revisa contratos, identifica cláusulas de riesgo y sugiere cambios.', 'active', 'low', '{"redlineMode": true}', now()),
  ('00000000-0000-4000-8000-000000000308', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000208', 'Bruno', 'Agente de inventario', 'Monitorea existencias, anomalías y puntos de reposición.', 'active', 'high', '{"reorderWindowDays": 14}', now())
on conflict (id) do nothing;

update public.departments set lead_agent_id = '00000000-0000-4000-8000-000000000301' where slug = 'ventas';
update public.departments set lead_agent_id = '00000000-0000-4000-8000-000000000302' where slug = 'rrhh';
update public.departments set lead_agent_id = '00000000-0000-4000-8000-000000000303' where slug = 'finanzas';
update public.departments set lead_agent_id = '00000000-0000-4000-8000-000000000304' where slug = 'soporte';
update public.departments set lead_agent_id = '00000000-0000-4000-8000-000000000305' where slug = 'marketing';
update public.departments set lead_agent_id = '00000000-0000-4000-8000-000000000306' where slug = 'compras';
update public.departments set lead_agent_id = '00000000-0000-4000-8000-000000000307' where slug = 'juridico';
update public.departments set lead_agent_id = '00000000-0000-4000-8000-000000000308' where slug = 'inventario';

insert into public.agent_capabilities (agent_id, name, description, confidence_score)
values
  ('00000000-0000-4000-8000-000000000301', 'Generar cotizaciones', 'Crea propuestas comerciales con condiciones y vigencia.', 0.940),
  ('00000000-0000-4000-8000-000000000302', 'Analizar CV', 'Evalúa experiencia y ajuste contra la vacante.', 0.880),
  ('00000000-0000-4000-8000-000000000303', 'Generar facturas', 'Prepara facturas desde cotizaciones aceptadas.', 0.910),
  ('00000000-0000-4000-8000-000000000304', 'Responder tickets', 'Sugiere respuestas y detecta escalaciones.', 0.890),
  ('00000000-0000-4000-8000-000000000305', 'Crear campañas', 'Propone audiencias, mensajes y calendarios.', 0.860),
  ('00000000-0000-4000-8000-000000000307', 'Revisar contratos', 'Detecta cláusulas sensibles y genera observaciones.', 0.920),
  ('00000000-0000-4000-8000-000000000308', 'Detectar anomalías', 'Identifica variaciones inesperadas de inventario.', 0.900);

insert into public.workflows (id, organization_id, department_id, name, description, status, trigger)
values
  ('00000000-0000-4000-8000-000000000401', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000201', 'Nueva venta empresarial', 'Convierte un lead calificado en propuesta, revisión legal y factura.', 'running', 'Oportunidad alcanza probabilidad mayor a 60%'),
  ('00000000-0000-4000-8000-000000000402', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000202', 'Reclutamiento de candidato', 'Filtra candidatos, agenda entrevistas y genera resumen ejecutivo.', 'running', 'Nueva vacante aprobada'),
  ('00000000-0000-4000-8000-000000000403', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000203', 'Generación de factura', 'Emite factura desde una cotización aceptada y avisa a cobranza.', 'completed', 'Cotización aceptada'),
  ('00000000-0000-4000-8000-000000000404', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000204', 'Atención de ticket crítico', 'Clasifica incidente, convoca agente experto y notifica al cliente.', 'running', 'Ticket marcado como crítico'),
  ('00000000-0000-4000-8000-000000000405', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000208', 'Reposición de inventario', 'Detecta faltantes, consulta proveedores y prepara orden de compra.', 'paused', 'Stock proyectado menor al punto mínimo')
on conflict (id) do nothing;

insert into public.workflow_steps (workflow_id, agent_id, step_order, name, status, expected_output)
values
  ('00000000-0000-4000-8000-000000000401', '00000000-0000-4000-8000-000000000301', 1, 'Calificar necesidad y presupuesto', 'completed', 'Resumen comercial del caso'),
  ('00000000-0000-4000-8000-000000000401', '00000000-0000-4000-8000-000000000307', 2, 'Revisar condiciones contractuales', 'running', 'Observaciones legales'),
  ('00000000-0000-4000-8000-000000000401', '00000000-0000-4000-8000-000000000303', 3, 'Preparar factura proforma', 'pending', 'Factura lista para aprobación'),
  ('00000000-0000-4000-8000-000000000402', '00000000-0000-4000-8000-000000000302', 1, 'Filtrar candidatos', 'running', 'Shortlist priorizada'),
  ('00000000-0000-4000-8000-000000000404', '00000000-0000-4000-8000-000000000304', 1, 'Clasificar impacto y SLA', 'running', 'Diagnóstico inicial'),
  ('00000000-0000-4000-8000-000000000405', '00000000-0000-4000-8000-000000000308', 1, 'Detectar faltantes proyectados', 'blocked', 'Lista de SKUs con riesgo')
on conflict (workflow_id, step_order) do nothing;

insert into public.customers (id, organization_id, name, contact_name, email, phone, segment, status)
values
  ('00000000-0000-4000-8000-000000000501', '00000000-0000-4000-8000-000000000001', 'Halo Retail', 'Mariana López', 'mariana@halo.test', '+504 2222-0101', 'Retail regional', 'active'),
  ('00000000-0000-4000-8000-000000000502', '00000000-0000-4000-8000-000000000001', 'Nova Logistics', 'Carlos Méndez', 'carlos@nova.test', '+504 2222-0202', 'Logística', 'lead'),
  ('00000000-0000-4000-8000-000000000503', '00000000-0000-4000-8000-000000000001', 'Orion Health', 'Lucía Castro', 'lucia@orion.test', '+504 2222-0303', 'Salud', 'active')
on conflict (id) do nothing;

insert into public.opportunities (id, organization_id, customer_id, owner_agent_id, name, stage, amount, probability, expected_close_date)
values
  ('00000000-0000-4000-8000-000000000601', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000501', '00000000-0000-4000-8000-000000000301', 'Expansión omnicanal Halo', 'proposal', 84200, 72, '2026-07-18'),
  ('00000000-0000-4000-8000-000000000602', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000502', '00000000-0000-4000-8000-000000000301', 'Automatización de rutas Nova', 'qualification', 43600, 48, '2026-08-02'),
  ('00000000-0000-4000-8000-000000000603', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000503', '00000000-0000-4000-8000-000000000301', 'Mesa de soporte Orion', 'negotiation', 61800, 81, '2026-07-10')
on conflict (id) do nothing;

insert into public.quotes (id, organization_id, opportunity_id, customer_id, agent_id, quote_number, status, amount, valid_until)
values
  ('00000000-0000-4000-8000-000000000701', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000601', '00000000-0000-4000-8000-000000000501', '00000000-0000-4000-8000-000000000301', 'COT-2026-0148', 'sent', 84200, '2026-07-15'),
  ('00000000-0000-4000-8000-000000000702', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000603', '00000000-0000-4000-8000-000000000503', '00000000-0000-4000-8000-000000000301', 'COT-2026-0153', 'accepted', 61800, '2026-07-05')
on conflict (quote_number) do nothing;

insert into public.invoices (id, organization_id, customer_id, quote_id, agent_id, invoice_number, status, amount, due_date, issued_at)
values
  ('00000000-0000-4000-8000-000000000801', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000503', '00000000-0000-4000-8000-000000000702', '00000000-0000-4000-8000-000000000303', 'FAC-2026-0881', 'sent', 61800, '2026-07-30', '2026-06-28'),
  ('00000000-0000-4000-8000-000000000802', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000501', '00000000-0000-4000-8000-000000000701', '00000000-0000-4000-8000-000000000303', 'FAC-2026-0872', 'overdue', 18400, '2026-06-25', '2026-06-05')
on conflict (invoice_number) do nothing;

insert into public.tickets (id, organization_id, customer_id, assigned_agent_id, department_id, subject, status, priority, sla_due_at)
values
  ('00000000-0000-4000-8000-000000000901', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000503', '00000000-0000-4000-8000-000000000304', '00000000-0000-4000-8000-000000000204', 'Intermitencia en portal de pacientes', 'escalated', 'critical', now() + interval '90 minutes'),
  ('00000000-0000-4000-8000-000000000902', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000501', '00000000-0000-4000-8000-000000000304', '00000000-0000-4000-8000-000000000204', 'Error de sincronización de pedidos', 'in_progress', 'high', now() + interval '1 day')
on conflict (id) do nothing;

insert into public.candidates (id, organization_id, department_id, assigned_agent_id, full_name, email, position, stage, score)
values
  ('00000000-0000-4000-8000-000000001001', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000204', '00000000-0000-4000-8000-000000000302', 'Laura Sánchez', 'laura.sanchez@example.test', 'Coordinadora de soporte', 'interview', 91),
  ('00000000-0000-4000-8000-000000001002', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000203', '00000000-0000-4000-8000-000000000302', 'Raúl Pineda', 'raul.pineda@example.test', 'Analista financiero', 'screening', 84)
on conflict (id) do nothing;

insert into public.documents (id, organization_id, agent_id, customer_id, opportunity_id, title, document_type, status, storage_path)
values
  ('00000000-0000-4000-8000-000000001101', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000307', '00000000-0000-4000-8000-000000000503', '00000000-0000-4000-8000-000000000603', 'Contrato marco de soporte Orion', 'contract', 'review', 'documents/orion/contrato-marco.pdf'),
  ('00000000-0000-4000-8000-000000001102', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000308', null, null, 'Reporte de anomalías de inventario', 'report', 'approved', 'documents/inventory/anomalias-junio.pdf')
on conflict (id) do nothing;

insert into public.tasks (id, organization_id, department_id, agent_id, assignee_profile_id, workflow_id, ticket_id, title, status, priority, due_date)
values
  ('00000000-0000-4000-8000-000000001201', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000207', '00000000-0000-4000-8000-000000000307', null, '00000000-0000-4000-8000-000000000401', null, 'Validar cláusulas de renovación automática', 'in_progress', 'high', '2026-07-01'),
  ('00000000-0000-4000-8000-000000001202', '00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000204', '00000000-0000-4000-8000-000000000304', null, '00000000-0000-4000-8000-000000000404', '00000000-0000-4000-8000-000000000901', 'Enviar actualización de incidente a Orion', 'pending', 'critical', current_date)
on conflict (id) do nothing;

insert into public.agent_messages (organization_id, from_agent_id, to_agent_id, workflow_id, task_id, subject, body)
values
  ('00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000307', '00000000-0000-4000-8000-000000000301', '00000000-0000-4000-8000-000000000401', '00000000-0000-4000-8000-000000001201', 'Riesgo en renovación automática', 'Sugiero cambiar la renovación a aceptación explícita del cliente.'),
  ('00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000304', '00000000-0000-4000-8000-000000000303', '00000000-0000-4000-8000-000000000404', '00000000-0000-4000-8000-000000001202', 'Crédito de servicio potencial', 'El SLA de Orion puede requerir nota de crédito si supera 90 minutos.');

insert into public.integrations (organization_id, name, provider, status, config)
values
  ('00000000-0000-4000-8000-000000000001', 'WhatsApp', 'Meta Business', 'connected', '{"phoneNumber": "+504 9000-0000"}'),
  ('00000000-0000-4000-8000-000000000001', 'Correo', 'Google Workspace', 'connected', '{"domain": "aurelia.test"}'),
  ('00000000-0000-4000-8000-000000000001', 'CRM', 'HubSpot', 'needs_setup', '{"owner": "Ventas"}'),
  ('00000000-0000-4000-8000-000000000001', 'ERP', 'Odoo', 'available', '{"modules": ["compras", "inventario", "finanzas"]}'),
  ('00000000-0000-4000-8000-000000000001', 'Calendario', 'Google Calendar', 'connected', '{"defaultCalendar": "operaciones"}'),
  ('00000000-0000-4000-8000-000000000001', 'Contabilidad', 'QuickBooks', 'available', '{"syncMode": "manual"}'),
  ('00000000-0000-4000-8000-000000000001', 'Inventario', 'NetSuite', 'needs_setup', '{"warehouses": 4}')
on conflict (organization_id, name) do nothing;

insert into public.audit_logs (organization_id, profile_id, agent_id, action, entity_type, entity_id, metadata)
values
  ('00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000101', '00000000-0000-4000-8000-000000000301', 'quote.sent', 'quote', '00000000-0000-4000-8000-000000000701', '{"channel": "email"}'),
  ('00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000102', '00000000-0000-4000-8000-000000000304', 'ticket.escalated', 'ticket', '00000000-0000-4000-8000-000000000901', '{"priority": "critical"}');

insert into public.notifications (organization_id, profile_id, agent_id, task_id, title, body, status)
values
  ('00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000101', '00000000-0000-4000-8000-000000000304', '00000000-0000-4000-8000-000000001202', 'Ticket crítico cerca del SLA', 'Orion Health necesita actualización antes del vencimiento.', 'unread'),
  ('00000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000102', '00000000-0000-4000-8000-000000000306', null, 'Agente de compras pausado', 'Ian requiere revisión humana antes de ejecutar órdenes.', 'read');

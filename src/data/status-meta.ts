import type { BadgeVariant } from "@/components/ui";
import type {
  AgentStatus,
  AutonomyLevel,
  IntegrationStatus,
  InvoiceStatus,
  OpportunityStage,
  Priority,
  QuoteStatus,
  StepStatus,
  TaskStatus,
  TicketStatus,
  WorkflowStatus,
} from "@/types/database";

export interface StatusMeta {
  label: string;
  variant: BadgeVariant;
}

export const agentStatusMeta: Record<AgentStatus, StatusMeta> = {
  active: { label: "Activo", variant: "success" },
  paused: { label: "Pausado", variant: "warning" },
  review: { label: "En revisión", variant: "info" },
};

export const autonomyMeta: Record<AutonomyLevel, StatusMeta> = {
  low: { label: "Bajo", variant: "neutral" },
  medium: { label: "Medio", variant: "brand" },
  high: { label: "Alto", variant: "success" },
};

export const workflowStatusMeta: Record<WorkflowStatus, StatusMeta> = {
  draft: { label: "Borrador", variant: "neutral" },
  running: { label: "En ejecución", variant: "success" },
  paused: { label: "Pausado", variant: "warning" },
  completed: { label: "Completado", variant: "info" },
};

export const taskStatusMeta: Record<TaskStatus, StatusMeta> = {
  pending: { label: "Pendiente", variant: "neutral" },
  in_progress: { label: "En progreso", variant: "brand" },
  completed: { label: "Completada", variant: "success" },
  blocked: { label: "Bloqueada", variant: "danger" },
};

export const stepStatusMeta: Record<StepStatus, StatusMeta> = {
  pending: { label: "Pendiente", variant: "neutral" },
  running: { label: "En ejecución", variant: "brand" },
  completed: { label: "Completado", variant: "success" },
  blocked: { label: "Bloqueado", variant: "danger" },
};

export const ticketStatusMeta: Record<TicketStatus, StatusMeta> = {
  open: { label: "Abierto", variant: "neutral" },
  in_progress: { label: "En progreso", variant: "brand" },
  resolved: { label: "Resuelto", variant: "success" },
  escalated: { label: "Escalado", variant: "danger" },
};

export const priorityMeta: Record<Priority, StatusMeta> = {
  low: { label: "Baja", variant: "neutral" },
  medium: { label: "Media", variant: "brand" },
  high: { label: "Alta", variant: "warning" },
  critical: { label: "Crítica", variant: "danger" },
};

export const opportunityStageMeta: Record<OpportunityStage, StatusMeta> = {
  prospecting: { label: "Prospección", variant: "neutral" },
  qualification: { label: "Calificación", variant: "brand" },
  proposal: { label: "Propuesta", variant: "info" },
  negotiation: { label: "Negociación", variant: "warning" },
  won: { label: "Ganada", variant: "success" },
  lost: { label: "Perdida", variant: "danger" },
};

export const quoteStatusMeta: Record<QuoteStatus, StatusMeta> = {
  draft: { label: "Borrador", variant: "neutral" },
  sent: { label: "Enviada", variant: "info" },
  accepted: { label: "Aceptada", variant: "success" },
  rejected: { label: "Rechazada", variant: "danger" },
};

export const invoiceStatusMeta: Record<InvoiceStatus, StatusMeta> = {
  draft: { label: "Borrador", variant: "neutral" },
  sent: { label: "Enviada", variant: "info" },
  paid: { label: "Pagada", variant: "success" },
  overdue: { label: "Vencida", variant: "danger" },
};

export const integrationStatusMeta: Record<IntegrationStatus, StatusMeta> = {
  connected: { label: "Conectada", variant: "success" },
  available: { label: "Disponible", variant: "neutral" },
  needs_setup: { label: "Requiere configuración", variant: "warning" },
};

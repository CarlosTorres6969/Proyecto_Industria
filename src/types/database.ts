export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type AgentStatus = "active" | "paused" | "review";
export type AutonomyLevel = "low" | "medium" | "high";
export type WorkflowStatus = "draft" | "running" | "paused" | "completed";
export type StepStatus = "pending" | "running" | "completed" | "blocked";
export type TaskStatus = "pending" | "in_progress" | "completed" | "blocked";
export type TicketStatus = "open" | "in_progress" | "resolved" | "escalated";
export type OpportunityStage =
  | "prospecting"
  | "qualification"
  | "proposal"
  | "negotiation"
  | "won"
  | "lost";
export type QuoteStatus = "draft" | "sent" | "accepted" | "rejected";
export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue";
export type IntegrationStatus = "connected" | "available" | "needs_setup";
export type Priority = "low" | "medium" | "high" | "critical";
export type NotificationStatus = "unread" | "read";

export interface Organization {
  id: string;
  name: string;
  slug: string;
  industry: string;
  plan: string;
  createdAt: string;
  updatedAt: string;
}

export interface Profile {
  id: string;
  organizationId: string;
  authUserId?: string;
  fullName: string;
  role: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface Department {
  id: string;
  organizationId: string;
  name: string;
  slug: string;
  description: string;
  status: "active" | "planning" | "paused";
  leadAgentId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Agent {
  id: string;
  organizationId: string;
  departmentId: string;
  name: string;
  role: string;
  description: string;
  status: AgentStatus;
  autonomyLevel: AutonomyLevel;
  config: Json;
  lastActivityAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface AgentCapability {
  id: string;
  agentId: string;
  name: string;
  description: string;
  confidenceScore: number;
  createdAt: string;
}

export interface Workflow {
  id: string;
  organizationId: string;
  departmentId: string;
  name: string;
  description: string;
  status: WorkflowStatus;
  trigger: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowStep {
  id: string;
  workflowId: string;
  agentId: string;
  stepOrder: number;
  name: string;
  status: StepStatus;
  expectedOutput: string;
  createdAt: string;
  updatedAt: string;
}

export interface AgentMessage {
  id: string;
  organizationId: string;
  fromAgentId: string;
  toAgentId: string;
  workflowId?: string;
  taskId?: string;
  subject: string;
  body: string;
  createdAt: string;
}

export interface Customer {
  id: string;
  organizationId: string;
  name: string;
  contactName: string;
  email: string;
  phone: string;
  segment: string;
  status: "active" | "lead" | "at_risk";
  createdAt: string;
  updatedAt: string;
}

export interface Opportunity {
  id: string;
  organizationId: string;
  customerId: string;
  ownerAgentId: string;
  name: string;
  stage: OpportunityStage;
  amount: number;
  probability: number;
  expectedCloseDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface Quote {
  id: string;
  organizationId: string;
  opportunityId: string;
  customerId: string;
  agentId: string;
  quoteNumber: string;
  status: QuoteStatus;
  amount: number;
  validUntil: string;
  createdAt: string;
  updatedAt: string;
}

export interface Invoice {
  id: string;
  organizationId: string;
  customerId: string;
  quoteId?: string;
  agentId: string;
  invoiceNumber: string;
  status: InvoiceStatus;
  amount: number;
  dueDate: string;
  issuedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface Ticket {
  id: string;
  organizationId: string;
  customerId: string;
  assignedAgentId: string;
  departmentId: string;
  subject: string;
  status: TicketStatus;
  priority: Priority;
  slaDueAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface Candidate {
  id: string;
  organizationId: string;
  departmentId: string;
  assignedAgentId: string;
  fullName: string;
  email: string;
  position: string;
  stage: "screening" | "interview" | "offer" | "rejected";
  score: number;
  createdAt: string;
  updatedAt: string;
}

export interface Document {
  id: string;
  organizationId: string;
  agentId: string;
  customerId?: string;
  opportunityId?: string;
  title: string;
  documentType: "contract" | "quote" | "report" | "legal" | "invoice";
  status: "draft" | "review" | "approved" | "archived";
  storagePath?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  organizationId: string;
  departmentId?: string;
  agentId?: string;
  assigneeProfileId?: string;
  workflowId?: string;
  ticketId?: string;
  title: string;
  status: TaskStatus;
  priority: Priority;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Integration {
  id: string;
  organizationId: string;
  name: string;
  provider: string;
  status: IntegrationStatus;
  config: Json;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  organizationId: string;
  profileId?: string;
  agentId?: string;
  action: string;
  entityType: string;
  entityId?: string;
  metadata: Json;
  createdAt: string;
}

export interface Notification {
  id: string;
  organizationId: string;
  profileId?: string;
  agentId?: string;
  taskId?: string;
  title: string;
  body: string;
  status: NotificationStatus;
  createdAt: string;
}

export interface OrganizationRow {
  id: string;
  name: string;
  slug: string;
  industry: string;
  plan: string;
  created_at: string;
  updated_at: string;
}

export interface ProfileRow {
  id: string;
  organization_id: string;
  auth_user_id: string | null;
  full_name: string;
  role: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface DepartmentRow {
  id: string;
  organization_id: string;
  name: string;
  slug: string;
  description: string;
  status: string;
  lead_agent_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface AgentRow {
  id: string;
  organization_id: string;
  department_id: string;
  name: string;
  role: string;
  description: string;
  status: string;
  autonomy_level: string;
  config: Json;
  last_activity_at: string;
  created_at: string;
  updated_at: string;
}

export interface AgentCapabilityRow {
  id: string;
  agent_id: string;
  name: string;
  description: string;
  confidence_score: number;
  created_at: string;
}

export interface WorkflowRow {
  id: string;
  organization_id: string;
  department_id: string;
  name: string;
  description: string;
  status: string;
  trigger: string;
  created_at: string;
  updated_at: string;
}

export interface WorkflowStepRow {
  id: string;
  workflow_id: string;
  agent_id: string;
  step_order: number;
  name: string;
  status: string;
  expected_output: string;
  created_at: string;
  updated_at: string;
}

export interface AgentMessageRow {
  id: string;
  organization_id: string;
  from_agent_id: string;
  to_agent_id: string;
  workflow_id: string | null;
  task_id: string | null;
  subject: string;
  body: string;
  created_at: string;
}

export interface CustomerRow {
  id: string;
  organization_id: string;
  name: string;
  contact_name: string;
  email: string;
  phone: string;
  segment: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface OpportunityRow {
  id: string;
  organization_id: string;
  customer_id: string;
  owner_agent_id: string;
  name: string;
  stage: string;
  amount: number;
  probability: number;
  expected_close_date: string;
  created_at: string;
  updated_at: string;
}

export interface QuoteRow {
  id: string;
  organization_id: string;
  opportunity_id: string;
  customer_id: string;
  agent_id: string;
  quote_number: string;
  status: string;
  amount: number;
  valid_until: string;
  created_at: string;
  updated_at: string;
}

export interface InvoiceRow {
  id: string;
  organization_id: string;
  customer_id: string;
  quote_id: string | null;
  agent_id: string;
  invoice_number: string;
  status: string;
  amount: number;
  due_date: string;
  issued_at: string;
  created_at: string;
  updated_at: string;
}

export interface TicketRow {
  id: string;
  organization_id: string;
  customer_id: string;
  assigned_agent_id: string;
  department_id: string;
  subject: string;
  status: string;
  priority: string;
  sla_due_at: string;
  created_at: string;
  updated_at: string;
}

export interface CandidateRow {
  id: string;
  organization_id: string;
  department_id: string;
  assigned_agent_id: string;
  full_name: string;
  email: string;
  position: string;
  stage: string;
  score: number;
  created_at: string;
  updated_at: string;
}

export interface DocumentRow {
  id: string;
  organization_id: string;
  agent_id: string;
  customer_id: string | null;
  opportunity_id: string | null;
  title: string;
  document_type: string;
  status: string;
  storage_path: string | null;
  created_at: string;
  updated_at: string;
}

export interface TaskRow {
  id: string;
  organization_id: string;
  department_id: string | null;
  agent_id: string | null;
  assignee_profile_id: string | null;
  workflow_id: string | null;
  ticket_id: string | null;
  title: string;
  status: string;
  priority: string;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface IntegrationRow {
  id: string;
  organization_id: string;
  name: string;
  provider: string;
  status: string;
  config: Json;
  created_at: string;
  updated_at: string;
}

export interface AuditLogRow {
  id: string;
  organization_id: string;
  profile_id: string | null;
  agent_id: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  metadata: Json;
  created_at: string;
}

export interface NotificationRow {
  id: string;
  organization_id: string;
  profile_id: string | null;
  agent_id: string | null;
  task_id: string | null;
  title: string;
  body: string;
  status: string;
  created_at: string;
}

export interface TableDefinition<Row> {
  Row: Row;
  Insert: Partial<Row>;
  Update: Partial<Row>;
  Relationships: [];
}

export interface Database {
  public: {
    Tables: {
      organizations: TableDefinition<OrganizationRow>;
      profiles: TableDefinition<ProfileRow>;
      departments: TableDefinition<DepartmentRow>;
      agents: TableDefinition<AgentRow>;
      agent_capabilities: TableDefinition<AgentCapabilityRow>;
      workflows: TableDefinition<WorkflowRow>;
      workflow_steps: TableDefinition<WorkflowStepRow>;
      agent_messages: TableDefinition<AgentMessageRow>;
      customers: TableDefinition<CustomerRow>;
      opportunities: TableDefinition<OpportunityRow>;
      quotes: TableDefinition<QuoteRow>;
      invoices: TableDefinition<InvoiceRow>;
      tickets: TableDefinition<TicketRow>;
      candidates: TableDefinition<CandidateRow>;
      documents: TableDefinition<DocumentRow>;
      tasks: TableDefinition<TaskRow>;
      integrations: TableDefinition<IntegrationRow>;
      audit_logs: TableDefinition<AuditLogRow>;
      notifications: TableDefinition<NotificationRow>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

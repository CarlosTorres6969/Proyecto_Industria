import { notFound } from "next/navigation";

import { Badge, Button, Card, DataTable, type DataTableColumn } from "@/components/ui";
import {
  agentCapabilities,
  agentMessages,
  agents,
  tasks,
  workflows,
  workflowSteps,
} from "@/data/mocks/mock-data";
import { getAgentById, getDepartmentById, getWorkflowById } from "@/data/selectors";
import {
  agentStatusMeta,
  autonomyMeta,
  taskStatusMeta,
  workflowStatusMeta,
} from "@/data/status-meta";
import { AppShell } from "@/layouts/app-shell";
import type { AgentMessage, Task, Workflow } from "@/types/database";
import { formatDateTime } from "@/utils/format";

export interface AgentDetailViewProps {
  agentId: string;
}

const taskColumns: DataTableColumn<Task>[] = [
  {
    key: "title",
    header: "Tarea",
    render: (task) => <span className="font-semibold text-foreground">{task.title}</span>,
  },
  {
    key: "status",
    header: "Estado",
    render: (task) => {
      const status = taskStatusMeta[task.status];
      return <Badge variant={status.variant}>{status.label}</Badge>;
    },
  },
  {
    key: "due",
    header: "Fecha límite",
    render: (task) => task.dueDate ?? "Sin fecha",
  },
];

const messageColumns: DataTableColumn<AgentMessage>[] = [
  {
    key: "subject",
    header: "Mensaje",
    render: (message) => (
      <div>
        <p className="font-semibold text-foreground">{message.subject}</p>
        <p className="text-xs text-muted">{message.body}</p>
      </div>
    ),
  },
  {
    key: "to",
    header: "Destino",
    render: (message) => getAgentById(message.toAgentId)?.name ?? "Agente",
  },
  {
    key: "date",
    header: "Fecha",
    render: (message) => formatDateTime(message.createdAt),
  },
];

const workflowColumns: DataTableColumn<Workflow>[] = [
  {
    key: "name",
    header: "Workflow",
    render: (workflow) => (
      <div>
        <p className="font-semibold text-foreground">{workflow.name}</p>
        <p className="text-xs text-muted">{workflow.trigger}</p>
      </div>
    ),
  },
  {
    key: "status",
    header: "Estado",
    render: (workflow) => {
      const status = workflowStatusMeta[workflow.status];
      return <Badge variant={status.variant}>{status.label}</Badge>;
    },
  },
];

export const AgentDetailView = ({ agentId }: AgentDetailViewProps) => {
  const agent = agents.find((item) => item.id === agentId);

  if (!agent) {
    notFound();
  }

  const department = getDepartmentById(agent.departmentId);
  const status = agentStatusMeta[agent.status];
  const autonomy = autonomyMeta[agent.autonomyLevel];
  const capabilities = agentCapabilities.filter((capability) => capability.agentId === agent.id);
  const agentTasks = tasks.filter((task) => task.agentId === agent.id);
  const messages = agentMessages.filter((message) => message.fromAgentId === agent.id);
  const relatedWorkflowIds = new Set(
    workflowSteps
      .filter((step) => step.agentId === agent.id)
      .map((step) => step.workflowId),
  );
  const relatedWorkflows = workflows.filter((workflow) => relatedWorkflowIds.has(workflow.id));

  return (
    <AppShell
      actions={<Button>Ejecutar agente</Button>}
      activeHref="/agents"
      description={agent.description}
      eyebrow={department?.name ?? "Departamento"}
      title={agent.name}
    >
      <div className="grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <section className="grid gap-4">
          <Card>
            <h2 className="text-xl font-bold">Información del agente</h2>
            <dl className="mt-4 grid gap-4 text-sm">
              <div>
                <dt className="font-semibold text-muted">Rol</dt>
                <dd className="mt-1 text-muted-strong">{agent.role}</dd>
              </div>
              <div>
                <dt className="font-semibold text-muted">Departamento</dt>
                <dd className="mt-1 text-muted-strong">{department?.name}</dd>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant={status.variant}>{status.label}</Badge>
                <Badge variant={autonomy.variant}>Autonomía {autonomy.label}</Badge>
              </div>
              <div>
                <dt className="font-semibold text-muted">Última actividad</dt>
                <dd className="mt-1 text-muted-strong">
                  {formatDateTime(agent.lastActivityAt)}
                </dd>
              </div>
            </dl>
          </Card>

          <Card>
            <h2 className="text-xl font-bold">Capacidades</h2>
            <div className="mt-4 grid gap-3">
              {capabilities.map((capability) => (
                <div className="rounded-card border border-border p-3" key={capability.id}>
                  <p className="font-semibold">{capability.name}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    {capability.description}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-brand">
                    Confianza {(capability.confidenceScore * 100).toFixed(0)}%
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <section className="grid gap-6">
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Tareas recientes</h2>
              <Badge variant="brand">{agentTasks.length} tareas</Badge>
            </div>
            <DataTable columns={taskColumns} rows={agentTasks} />
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Mensajes enviados</h2>
              <Badge variant="info">{messages.length} mensajes</Badge>
            </div>
            <DataTable columns={messageColumns} rows={messages} />
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Workflows donde participa</h2>
              <Badge variant="success">{relatedWorkflows.length} flujos</Badge>
            </div>
            <DataTable columns={workflowColumns} rows={relatedWorkflows} />
          </div>
        </section>
      </div>
    </AppShell>
  );
};

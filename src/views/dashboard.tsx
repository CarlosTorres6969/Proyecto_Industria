import { Badge, Card, DataTable, type DataTableColumn } from "@/components/ui";
import {
  agentMessages,
  agents,
  dashboardMetrics,
  tickets,
  workflows,
} from "@/data/mocks/mock-data";
import { agentStatusMeta, ticketStatusMeta, workflowStatusMeta } from "@/data/status-meta";
import { getAgentById } from "@/data/selectors";
import { AppShell } from "@/layouts/app-shell";
import type { Agent, Workflow } from "@/types/database";
import { formatDateTime } from "@/utils/format";

const agentColumns: DataTableColumn<Agent>[] = [
  {
    key: "name",
    header: "Agente",
    render: (agent) => (
      <div>
        <p className="font-semibold text-foreground">{agent.name}</p>
        <p className="text-xs text-muted">{agent.role}</p>
      </div>
    ),
  },
  {
    key: "status",
    header: "Estado",
    render: (agent) => {
      const status = agentStatusMeta[agent.status];
      return <Badge variant={status.variant}>{status.label}</Badge>;
    },
  },
  {
    key: "activity",
    header: "Última actividad",
    render: (agent) => formatDateTime(agent.lastActivityAt),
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

export const DashboardView = () => {
  const openTickets = tickets.filter((ticket) => ticket.status !== "resolved");
  const runningWorkflows = workflows.filter((workflow) => workflow.status === "running");

  return (
    <AppShell
      activeHref="/dashboard"
      description="Vista ejecutiva de agentes, flujos, tickets, oportunidades y alertas operativas."
      eyebrow="Operación"
      title="Dashboard empresarial"
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {dashboardMetrics.map((metric) => (
          <Card as="article" key={metric.label}>
            <p className="text-sm font-semibold text-muted">{metric.label}</p>
            <p className="mt-3 text-3xl font-bold text-foreground">{metric.value}</p>
            <p className="mt-2 text-sm text-muted">{metric.detail}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold">Actividad reciente de agentes</h2>
            <Badge variant="brand">{agents.length} agentes</Badge>
          </div>
          <DataTable columns={agentColumns} rows={agents.slice(0, 6)} />
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold">Estado general</h2>
            <Badge variant="success">Operativo</Badge>
          </div>
          <div className="grid gap-3">
            {openTickets.map((ticket) => {
              const agent = getAgentById(ticket.assignedAgentId);
              const status = ticketStatusMeta[ticket.status];
              return (
                <Card as="article" className="p-4" key={ticket.id}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold">{ticket.subject}</h3>
                      <p className="mt-1 text-sm text-muted">
                        Asignado a {agent?.name ?? "Sin agente"}
                      </p>
                    </div>
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <section>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold">Flujos en ejecución</h2>
            <Badge variant="success">{runningWorkflows.length} activos</Badge>
          </div>
          <DataTable columns={workflowColumns} rows={runningWorkflows} />
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold">Mensajes entre agentes</h2>
            <Badge variant="info">{agentMessages.length} recientes</Badge>
          </div>
          <div className="grid gap-3">
            {agentMessages.map((message) => {
              const fromAgent = getAgentById(message.fromAgentId);
              const toAgent = getAgentById(message.toAgentId);
              return (
                <Card as="article" className="p-4" key={message.id}>
                  <p className="text-sm font-semibold text-foreground">{message.subject}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">{message.body}</p>
                  <p className="mt-3 text-xs text-muted">
                    {fromAgent?.name ?? "Agente"} a {toAgent?.name ?? "Agente"}
                  </p>
                </Card>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
};

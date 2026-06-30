import { Badge, Card, DataTable, type DataTableColumn } from "@/components/ui";
import { tickets } from "@/data/mocks/mock-data";
import { getAgentById, getCustomerById } from "@/data/selectors";
import { priorityMeta, ticketStatusMeta } from "@/data/status-meta";
import { AppShell } from "@/layouts/app-shell";
import type { Ticket } from "@/types/database";
import { formatDateTime } from "@/utils/format";

const columns: DataTableColumn<Ticket>[] = [
  {
    key: "subject",
    header: "Ticket",
    render: (ticket) => (
      <div>
        <p className="font-semibold text-foreground">{ticket.subject}</p>
        <p className="text-xs text-muted">
          {getCustomerById(ticket.customerId)?.name ?? "Cliente"}
        </p>
      </div>
    ),
  },
  {
    key: "status",
    header: "Estado",
    render: (ticket) => {
      const status = ticketStatusMeta[ticket.status];
      return <Badge variant={status.variant}>{status.label}</Badge>;
    },
  },
  {
    key: "priority",
    header: "Prioridad",
    render: (ticket) => {
      const priority = priorityMeta[ticket.priority];
      return <Badge variant={priority.variant}>{priority.label}</Badge>;
    },
  },
  {
    key: "agent",
    header: "Agente",
    render: (ticket) => getAgentById(ticket.assignedAgentId)?.name ?? "Sin agente",
  },
  {
    key: "sla",
    header: "SLA",
    render: (ticket) => formatDateTime(ticket.slaDueAt),
  },
];

export const TicketsView = () => {
  const criticalTickets = tickets.filter((ticket) => ticket.priority === "critical");
  const openTickets = tickets.filter((ticket) => ticket.status !== "resolved");

  return (
    <AppShell
      activeHref="/tickets"
      description="Tickets de soporte, prioridad, SLA y agente asignado para respuesta operativa."
      eyebrow="Soporte"
      title="Tickets"
    >
      <div className="grid gap-4 md:grid-cols-3">
        <Card as="article">
          <p className="text-sm font-semibold text-muted">Tickets abiertos</p>
          <p className="mt-3 text-3xl font-bold">{openTickets.length}</p>
        </Card>
        <Card as="article">
          <p className="text-sm font-semibold text-muted">Críticos</p>
          <p className="mt-3 text-3xl font-bold">{criticalTickets.length}</p>
        </Card>
        <Card as="article">
          <p className="text-sm font-semibold text-muted">SLA más cercano</p>
          <p className="mt-3 text-2xl font-bold">
            {formatDateTime(tickets[0]?.slaDueAt ?? new Date().toISOString())}
          </p>
        </Card>
      </div>

      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Mesa de soporte</h2>
          <Badge variant="danger">{criticalTickets.length} críticos</Badge>
        </div>
        <DataTable columns={columns} rows={tickets} />
      </section>
    </AppShell>
  );
};

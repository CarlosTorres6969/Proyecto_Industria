import Link from "next/link";

import { Badge, ButtonLink, Card, DataTable, type DataTableColumn } from "@/components/ui";
import { agents } from "@/data/mocks/mock-data";
import { getDepartmentById } from "@/data/selectors";
import { agentStatusMeta, autonomyMeta } from "@/data/status-meta";
import { AppShell } from "@/layouts/app-shell";
import type { Agent } from "@/types/database";
import { formatDateTime } from "@/utils/format";

const columns: DataTableColumn<Agent>[] = [
  {
    key: "agent",
    header: "Agente",
    render: (agent) => (
      <div>
        <Link className="font-semibold text-foreground" href={`/agents/${agent.id}`}>
          {agent.name}
        </Link>
        <p className="text-xs text-muted">{agent.role}</p>
      </div>
    ),
  },
  {
    key: "department",
    header: "Departamento",
    render: (agent) => getDepartmentById(agent.departmentId)?.name ?? "Sin departamento",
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
    key: "autonomy",
    header: "Autonomía",
    render: (agent) => {
      const autonomy = autonomyMeta[agent.autonomyLevel];
      return <Badge variant={autonomy.variant}>{autonomy.label}</Badge>;
    },
  },
  {
    key: "activity",
    header: "Última actividad",
    render: (agent) => formatDateTime(agent.lastActivityAt),
  },
  {
    key: "detail",
    header: "",
    align: "right",
    render: (agent) => (
      <ButtonLink href={`/agents/${agent.id}`} variant="ghost">
        Ver detalle
      </ButtonLink>
    ),
  },
];

export const AgentsView = () => (
  <AppShell
    activeHref="/agents"
    description="Consulta estado, autonomía, área responsable y actividad reciente de cada agente."
    eyebrow="Inteligencia operativa"
    title="Agentes IA"
  >
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {agents.map((agent) => {
        const department = getDepartmentById(agent.departmentId);
        const status = agentStatusMeta[agent.status];
        const autonomy = autonomyMeta[agent.autonomyLevel];

        return (
          <Card as="article" key={agent.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">{agent.name}</h2>
                <p className="mt-1 text-sm text-muted">{department?.name}</p>
              </div>
              <Badge variant={status.variant}>{status.label}</Badge>
            </div>
            <p className="mt-4 min-h-16 text-sm leading-6 text-muted">
              {agent.description}
            </p>
            <div className="mt-4 flex items-center justify-between gap-3">
              <Badge variant={autonomy.variant}>Autonomía {autonomy.label}</Badge>
              <ButtonLink href={`/agents/${agent.id}`} variant="secondary">
                Ver
              </ButtonLink>
            </div>
          </Card>
        );
      })}
    </div>

    <section className="mt-6">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold">Registro operativo</h2>
        <Badge variant="brand">{agents.length} agentes</Badge>
      </div>
      <DataTable columns={columns} rows={agents} />
    </section>
  </AppShell>
);

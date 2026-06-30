import { Badge, Card } from "@/components/ui";
import { agents, departments, workflows } from "@/data/mocks/mock-data";
import { agentStatusMeta, workflowStatusMeta } from "@/data/status-meta";
import { AppShell } from "@/layouts/app-shell";

export const DepartmentsView = () => (
  <AppShell
    activeHref="/departments"
    description="Mapa de áreas de negocio, agentes asignados y flujos activos por departamento."
    eyebrow="Organización"
    title="Departamentos"
  >
    <div className="grid gap-4 lg:grid-cols-2">
      {departments.map((department) => {
        const departmentAgents = agents.filter(
          (agent) => agent.departmentId === department.id,
        );
        const departmentWorkflows = workflows.filter(
          (workflow) => workflow.departmentId === department.id,
        );

        return (
          <Card as="article" key={department.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">{department.name}</h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {department.description}
                </p>
              </div>
              <Badge variant="success">Activo</Badge>
            </div>

            <div className="mt-5 grid gap-3">
              <div>
                <h3 className="text-sm font-semibold text-muted">Agentes asociados</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {departmentAgents.map((agent) => {
                    const status = agentStatusMeta[agent.status];
                    return (
                      <Badge key={agent.id} variant={status.variant}>
                        {agent.name}
                      </Badge>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-muted">Workflows</h3>
                <div className="mt-2 grid gap-2">
                  {departmentWorkflows.length > 0 ? (
                    departmentWorkflows.map((workflow) => {
                      const status = workflowStatusMeta[workflow.status];
                      return (
                        <div
                          className="flex items-center justify-between gap-3 rounded-card border border-border px-3 py-2"
                          key={workflow.id}
                        >
                          <span className="text-sm font-semibold">{workflow.name}</span>
                          <Badge variant={status.variant}>{status.label}</Badge>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-sm text-muted">Sin workflows activos.</p>
                  )}
                </div>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  </AppShell>
);

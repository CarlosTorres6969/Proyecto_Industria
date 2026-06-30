import { Badge, Card } from "@/components/ui";
import { workflows, workflowSteps } from "@/data/mocks/mock-data";
import { getAgentById, getDepartmentById } from "@/data/selectors";
import { stepStatusMeta, workflowStatusMeta } from "@/data/status-meta";
import { AppShell } from "@/layouts/app-shell";

export const WorkflowsView = () => (
  <AppShell
    activeHref="/workflows"
    description="Flujos automatizados con pasos, agentes participantes, disparadores y estado operativo."
    eyebrow="Automatización"
    title="Workflows"
  >
    <div className="grid gap-5">
      {workflows.map((workflow) => {
        const department = getDepartmentById(workflow.departmentId);
        const status = workflowStatusMeta[workflow.status];
        const steps = workflowSteps
          .filter((step) => step.workflowId === workflow.id)
          .sort((a, b) => a.stepOrder - b.stepOrder);

        return (
          <Card as="article" key={workflow.id}>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={status.variant}>{status.label}</Badge>
                  <Badge variant="neutral">{department?.name ?? "Departamento"}</Badge>
                </div>
                <h2 className="mt-3 text-2xl font-bold">{workflow.name}</h2>
                <p className="mt-2 max-w-4xl leading-7 text-muted">
                  {workflow.description}
                </p>
              </div>
              <div className="rounded-card border border-border px-4 py-3">
                <p className="text-xs font-semibold uppercase text-muted">Disparador</p>
                <p className="mt-1 text-sm font-semibold text-muted-strong">
                  {workflow.trigger}
                </p>
              </div>
            </div>

            <ol className="mt-6 grid gap-3 lg:grid-cols-3">
              {steps.map((step) => {
                const agent = getAgentById(step.agentId);
                const stepStatus = stepStatusMeta[step.status];
                return (
                  <li
                    className="rounded-card border border-border bg-surface-raised p-4"
                    key={step.id}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-sm font-bold text-brand">
                        Paso {step.stepOrder}
                      </span>
                      <Badge variant={stepStatus.variant}>{stepStatus.label}</Badge>
                    </div>
                    <h3 className="mt-3 font-semibold">{step.name}</h3>
                    <p className="mt-2 text-sm text-muted">
                      Agente: {agent?.name ?? "Sin agente"}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {step.expectedOutput}
                    </p>
                  </li>
                );
              })}
            </ol>
          </Card>
        );
      })}
    </div>
  </AppShell>
);

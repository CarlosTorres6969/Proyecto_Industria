import { Badge, Card, DataTable, type DataTableColumn } from "@/components/ui";
import { opportunities, quotes } from "@/data/mocks/mock-data";
import { getAgentById, getCustomerById } from "@/data/selectors";
import { opportunityStageMeta, quoteStatusMeta } from "@/data/status-meta";
import { AppShell } from "@/layouts/app-shell";
import type { Opportunity, Quote } from "@/types/database";
import { formatCurrency, formatDate } from "@/utils/format";

const opportunityColumns: DataTableColumn<Opportunity>[] = [
  {
    key: "name",
    header: "Oportunidad",
    render: (opportunity) => (
      <div>
        <p className="font-semibold text-foreground">{opportunity.name}</p>
        <p className="text-xs text-muted">
          {getCustomerById(opportunity.customerId)?.name ?? "Cliente"}
        </p>
      </div>
    ),
  },
  {
    key: "stage",
    header: "Etapa",
    render: (opportunity) => {
      const stage = opportunityStageMeta[opportunity.stage];
      return <Badge variant={stage.variant}>{stage.label}</Badge>;
    },
  },
  {
    key: "owner",
    header: "Agente",
    render: (opportunity) => getAgentById(opportunity.ownerAgentId)?.name ?? "Sin agente",
  },
  {
    key: "amount",
    header: "Monto",
    align: "right",
    render: (opportunity) => formatCurrency(opportunity.amount),
  },
  {
    key: "close",
    header: "Cierre esperado",
    render: (opportunity) => formatDate(opportunity.expectedCloseDate),
  },
];

const quoteColumns: DataTableColumn<Quote>[] = [
  {
    key: "quote",
    header: "Cotización",
    render: (quote) => quote.quoteNumber,
  },
  {
    key: "status",
    header: "Estado",
    render: (quote) => {
      const status = quoteStatusMeta[quote.status];
      return <Badge variant={status.variant}>{status.label}</Badge>;
    },
  },
  {
    key: "amount",
    header: "Monto",
    align: "right",
    render: (quote) => formatCurrency(quote.amount),
  },
];

export const OpportunitiesView = () => {
  const totalPipeline = opportunities.reduce(
    (sum, opportunity) => sum + opportunity.amount,
    0,
  );
  const weightedPipeline = opportunities.reduce(
    (sum, opportunity) => sum + opportunity.amount * (opportunity.probability / 100),
    0,
  );

  return (
    <AppShell
      activeHref="/opportunities"
      description="Pipeline comercial, probabilidad de cierre, agentes propietarios y cotizaciones vinculadas."
      eyebrow="Ventas"
      title="Oportunidades"
    >
      <div className="grid gap-4 md:grid-cols-3">
        <Card as="article">
          <p className="text-sm font-semibold text-muted">Pipeline total</p>
          <p className="mt-3 text-3xl font-bold">{formatCurrency(totalPipeline)}</p>
        </Card>
        <Card as="article">
          <p className="text-sm font-semibold text-muted">Pipeline ponderado</p>
          <p className="mt-3 text-3xl font-bold">{formatCurrency(weightedPipeline)}</p>
        </Card>
        <Card as="article">
          <p className="text-sm font-semibold text-muted">Cotizaciones activas</p>
          <p className="mt-3 text-3xl font-bold">{quotes.length}</p>
        </Card>
      </div>

      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Pipeline</h2>
          <Badge variant="brand">{opportunities.length} oportunidades</Badge>
        </div>
        <DataTable columns={opportunityColumns} rows={opportunities} />
      </section>

      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Cotizaciones vinculadas</h2>
          <Badge variant="info">{quotes.length} cotizaciones</Badge>
        </div>
        <DataTable columns={quoteColumns} rows={quotes} />
      </section>
    </AppShell>
  );
};

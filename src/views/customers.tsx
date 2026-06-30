import { Badge, Card, DataTable, type DataTableColumn } from "@/components/ui";
import { customers, opportunities, quotes } from "@/data/mocks/mock-data";
import { getAgentById, getCustomerById, getOpportunityById } from "@/data/selectors";
import { opportunityStageMeta, quoteStatusMeta } from "@/data/status-meta";
import { AppShell } from "@/layouts/app-shell";
import type { Customer, Quote } from "@/types/database";
import { formatCurrency, formatDate } from "@/utils/format";

const customerColumns: DataTableColumn<Customer>[] = [
  {
    key: "name",
    header: "Cliente",
    render: (customer) => (
      <div>
        <p className="font-semibold text-foreground">{customer.name}</p>
        <p className="text-xs text-muted">{customer.segment}</p>
      </div>
    ),
  },
  {
    key: "contact",
    header: "Contacto",
    render: (customer) => (
      <div>
        <p>{customer.contactName}</p>
        <p className="text-xs text-muted">{customer.email}</p>
      </div>
    ),
  },
  {
    key: "opportunities",
    header: "Oportunidades",
    render: (customer) =>
      opportunities.filter((opportunity) => opportunity.customerId === customer.id).length,
  },
];

const quoteColumns: DataTableColumn<Quote>[] = [
  {
    key: "number",
    header: "Cotización",
    render: (quote) => (
      <div>
        <p className="font-semibold text-foreground">{quote.quoteNumber}</p>
        <p className="text-xs text-muted">
          {getCustomerById(quote.customerId)?.name ?? "Cliente"}
        </p>
      </div>
    ),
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
  {
    key: "valid",
    header: "Vigencia",
    render: (quote) => formatDate(quote.validUntil),
  },
];

export const CustomersView = () => (
  <AppShell
    activeHref="/customers"
    description="Cuentas, contactos, oportunidades asociadas y cotizaciones generadas por agentes."
    eyebrow="Relación comercial"
    title="Clientes"
  >
    <section>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold">Cartera de clientes</h2>
        <Badge variant="brand">{customers.length} cuentas</Badge>
      </div>
      <DataTable columns={customerColumns} rows={customers} />
    </section>

    <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_0.85fr]">
      <section>
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Cotizaciones</h2>
          <Badge variant="info">{quotes.length} documentos</Badge>
        </div>
        <DataTable columns={quoteColumns} rows={quotes} />
      </section>

      <section>
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Resumen de oportunidades</h2>
          <Badge variant="success">{opportunities.length} abiertas</Badge>
        </div>
        <div className="grid gap-3">
          {opportunities.map((opportunity) => {
            const stage = opportunityStageMeta[opportunity.stage];
            const agent = getAgentById(opportunity.ownerAgentId);
            const customer = getCustomerById(opportunity.customerId);
            return (
              <Card as="article" className="p-4" key={opportunity.id}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">{opportunity.name}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {customer?.name} - {agent?.name}
                    </p>
                  </div>
                  <Badge variant={stage.variant}>{stage.label}</Badge>
                </div>
                <p className="mt-3 text-sm font-semibold text-muted-strong">
                  {formatCurrency(opportunity.amount)} - {opportunity.probability}%
                </p>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  </AppShell>
);

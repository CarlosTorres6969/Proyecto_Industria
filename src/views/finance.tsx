import { Badge, Card, DataTable, type DataTableColumn } from "@/components/ui";
import { invoices, quotes } from "@/data/mocks/mock-data";
import { getAgentById, getCustomerById } from "@/data/selectors";
import { invoiceStatusMeta, quoteStatusMeta } from "@/data/status-meta";
import { AppShell } from "@/layouts/app-shell";
import type { Invoice, Quote } from "@/types/database";
import { formatCurrency, formatDate } from "@/utils/format";

const invoiceColumns: DataTableColumn<Invoice>[] = [
  {
    key: "number",
    header: "Factura",
    render: (invoice) => (
      <div>
        <p className="font-semibold text-foreground">{invoice.invoiceNumber}</p>
        <p className="text-xs text-muted">
          {getCustomerById(invoice.customerId)?.name ?? "Cliente"}
        </p>
      </div>
    ),
  },
  {
    key: "status",
    header: "Estado",
    render: (invoice) => {
      const status = invoiceStatusMeta[invoice.status];
      return <Badge variant={status.variant}>{status.label}</Badge>;
    },
  },
  {
    key: "agent",
    header: "Agente",
    render: (invoice) => getAgentById(invoice.agentId)?.name ?? "Sin agente",
  },
  {
    key: "due",
    header: "Vencimiento",
    render: (invoice) => formatDate(invoice.dueDate),
  },
  {
    key: "amount",
    header: "Monto",
    align: "right",
    render: (invoice) => formatCurrency(invoice.amount),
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

export const FinanceView = () => {
  const pendingInvoices = invoices.filter((invoice) => invoice.status !== "paid");
  const overdueInvoices = invoices.filter((invoice) => invoice.status === "overdue");
  const pendingAmount = pendingInvoices.reduce(
    (sum, invoice) => sum + invoice.amount,
    0,
  );

  return (
    <AppShell
      activeHref="/finance"
      description="Facturas, estados de cobranza, montos pendientes y documentos comerciales relacionados."
      eyebrow="Finanzas"
      title="Finanzas"
    >
      <div className="grid gap-4 md:grid-cols-3">
        <Card as="article">
          <p className="text-sm font-semibold text-muted">Pendiente de cobro</p>
          <p className="mt-3 text-3xl font-bold">{formatCurrency(pendingAmount)}</p>
        </Card>
        <Card as="article">
          <p className="text-sm font-semibold text-muted">Facturas vencidas</p>
          <p className="mt-3 text-3xl font-bold">{overdueInvoices.length}</p>
        </Card>
        <Card as="article">
          <p className="text-sm font-semibold text-muted">Cotizaciones aceptadas</p>
          <p className="mt-3 text-3xl font-bold">
            {quotes.filter((quote) => quote.status === "accepted").length}
          </p>
        </Card>
      </div>

      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Facturas</h2>
          <Badge variant="warning">{pendingInvoices.length} pendientes</Badge>
        </div>
        <DataTable columns={invoiceColumns} rows={invoices} />
      </section>

      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">Cotizaciones comerciales</h2>
          <Badge variant="info">{quotes.length} registradas</Badge>
        </div>
        <DataTable columns={quoteColumns} rows={quotes} />
      </section>
    </AppShell>
  );
};

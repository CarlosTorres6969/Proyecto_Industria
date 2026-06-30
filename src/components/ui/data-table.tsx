import type { ReactNode } from "react";

import { cn } from "@/utils/cn";

export interface DataTableColumn<Row> {
  key: string;
  header: string;
  render: (row: Row) => ReactNode;
  align?: "left" | "right";
}

export interface DataTableProps<Row extends { id: string }> {
  rows: readonly Row[];
  columns: readonly DataTableColumn<Row>[];
  emptyLabel?: string;
}

export const DataTable = <Row extends { id: string }>({
  rows,
  columns,
  emptyLabel = "Sin registros",
}: DataTableProps<Row>) => (
  <div className="overflow-x-auto rounded-card border border-border bg-surface">
    <table className="min-w-full border-collapse text-left text-sm">
      <thead className="bg-surface-muted text-xs font-semibold uppercase text-muted">
        <tr>
          {columns.map((column) => (
            <th
              className={cn(
                "px-4 py-3",
                column.align === "right" && "text-right",
              )}
              key={column.key}
              scope="col"
            >
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-border">
        {rows.length > 0 ? (
          rows.map((row) => (
            <tr className="align-top" key={row.id}>
              {columns.map((column) => (
                <td
                  className={cn(
                    "px-4 py-3 text-muted-strong",
                    column.align === "right" && "text-right",
                  )}
                  key={column.key}
                >
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td className="px-4 py-6 text-center text-muted" colSpan={columns.length}>
              {emptyLabel}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

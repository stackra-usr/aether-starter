/**
 * Invoices page.
 */
import { column, heading, table, badge, section } from "@aether/ui";
import type { SchemaNode } from "@aether/contracts";

export interface Invoice {
  id: string;
  customer: string;
  amount: number;
  status: "paid" | "pending" | "overdue";
}

export const InvoicesPage = {
  route: "/invoices",
  intent: "Invoice list.",
  view(invoices: Invoice[]): SchemaNode {
    return column(
      heading("Invoices"),
      section(
        table(
          [
            { key: "id", label: "ID" },
            { key: "customer", label: "Customer" },
            { key: "amount", label: "Amount" },
            { key: "status", label: "Status" },
          ],
          invoices.map((inv) => ({
            id: inv.id,
            customer: inv.customer,
            amount: `$${inv.amount.toFixed(2)}`,
            status: inv.status,
          })),
        ),
      ),
    );
  },
};

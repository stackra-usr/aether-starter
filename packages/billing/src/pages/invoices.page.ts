/**
 * Invoices page.
 * Lists all invoices.
 */
import { define } from "@aether/core";
import type { Invoice } from "#contracts/invoice.contract";

export const InvoicesPage = define.page({
  route: "/invoices",
  intent: "List invoices.",
  /**
   * Render the invoices list.
   * @param invoices - Array of invoices to display.
   * @returns Schema tree for the page.
   */
  view(invoices: Invoice[]) {
    return {
      type: "column",
      children: [
        { type: "heading", props: { value: "Invoices" } },
        {
          type: "list",
          props: {
            items: invoices.map((i) => ({
              id: i.id,
              primary: `Invoice ${i.id}`,
              secondary: `$${i.amount}`,
              badge: i.status,
            })),
          },
        },
      ],
    };
  },
});

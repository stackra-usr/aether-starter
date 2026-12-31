import { define } from "@aether/core";
import type { Invoice } from "#contracts/invoice.contract";

export const InvoicesPage = define.page({
  route: "/invoices",
  intent: "List invoices.",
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

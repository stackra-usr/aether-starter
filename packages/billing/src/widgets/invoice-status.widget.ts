import { define } from "@aether/core";
import type { Invoice } from "#contracts/invoice.contract";

export const InvoiceStatus = define.widget({
  owner: "billing",
  intent: "Show invoice status.",
  view(invoice: Invoice) {
    const variant = invoice.status === "paid" ? "success" : invoice.status === "sent" ? "warning" : "default";
    return { type: "badge", props: { value: invoice.status, variant } };
  },
});

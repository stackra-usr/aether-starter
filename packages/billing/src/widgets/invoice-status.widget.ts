/**
 * Invoice status widget.
 * Shows invoice status as a badge.
 */
import { define } from "@aether/core";
import type { Invoice } from "#contracts/invoice.contract";

export const InvoiceStatus = define.widget({
  owner: "billing",
  intent: "Show invoice status.",
  /**
   * Render the invoice status badge.
   * @param invoice - Invoice to display.
   * @returns Badge schema node.
   */
  view(invoice: Invoice) {
    const variant = invoice.status === "paid" ? "success" : invoice.status === "sent" ? "warning" : "default";
    return { type: "badge", props: { value: invoice.status, variant } };
  },
});

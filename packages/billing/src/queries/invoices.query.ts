/**
 * Invoices query.
 * Fetches the list of invoices.
 */
import { define } from "@aether/core";
import type { Invoice } from "#contracts/invoice.contract";

export const InvoicesQuery = define.query({
  owner: "billing",
  intent: "Fetch invoices.",
  /**
   * Fetch all invoices.
   * @returns Array of invoices.
   */
  run(): Invoice[] {
    return [
      { id: "INV-001", customerId: "1", amount: 100, status: "paid", dueDate: "2026-01-15" },
      { id: "INV-002", customerId: "2", amount: 250, status: "sent", dueDate: "2026-02-01" },
    ];
  },
});

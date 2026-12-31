import { define } from "@aether/core";
import type { Invoice } from "#contracts/invoice.contract";

export const InvoicesQuery = define.query({
  owner: "billing",
  intent: "Fetch invoices.",
  run(): Invoice[] {
    return [
      { id: "INV-001", customerId: "1", amount: 100, status: "paid", dueDate: "2026-01-15" },
      { id: "INV-002", customerId: "2", amount: 250, status: "sent", dueDate: "2026-02-01" },
    ];
  },
});

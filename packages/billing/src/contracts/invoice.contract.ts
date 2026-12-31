/**
 * Invoice entity.
 */
export interface Invoice {
  /** Unique identifier. */
  id: string;
  /** Customer ID. */
  customerId: string;
  /** Amount in cents. */
  amount: number;
  /** Invoice status. */
  status: "draft" | "sent" | "paid";
  /** Due date (ISO string). */
  dueDate: string;
}

/**
 * Payment entity.
 */
export interface Payment {
  /** Unique identifier. */
  id: string;
  /** Associated invoice ID. */
  invoiceId: string;
  /** Amount in cents. */
  amount: number;
  /** Payment method. */
  method: "card" | "bank";
}

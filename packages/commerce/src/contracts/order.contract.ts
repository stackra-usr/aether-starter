/**
 * Order entity.
 */
export interface Order {
  /** Unique identifier. */
  id: string;
  /** Customer name. */
  customer: string;
  /** Total amount in cents. */
  total: number;
  /** Order status. */
  status: "pending" | "shipped" | "delivered";
}

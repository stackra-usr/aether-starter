/**
 * Orders query.
 * Fetches the list of orders.
 */
import { define } from "@aether/core";
import type { Order } from "#contracts/order.contract";

export const OrdersQuery = define.query({
  owner: "commerce",
  intent: "Fetch orders.",
  /**
   * Fetch all orders.
   * @returns Array of orders.
   */
  run(): Order[] {
    return [
      { id: "1", customer: "Alice", total: 100, status: "shipped" },
      { id: "2", customer: "Bob", total: 50, status: "pending" },
    ];
  },
});

/**
 * Orders page.
 * Lists all orders.
 */
import { define } from "@aether/core";
import type { Order } from "#contracts/order.contract";

export const OrdersPage = define.page({
  route: "/orders",
  intent: "List orders.",
  /**
   * Render the orders list.
   * @param orders - Array of orders to display.
   * @returns Schema tree for the page.
   */
  view(orders: Order[]) {
    return {
      type: "column",
      children: [
        { type: "heading", props: { value: "Orders" } },
        {
          type: "list",
          props: {
            items: orders.map((o) => ({
              id: o.id,
              primary: o.customer,
              secondary: `$${o.total}`,
              badge: o.status,
            })),
          },
        },
      ],
    };
  },
});

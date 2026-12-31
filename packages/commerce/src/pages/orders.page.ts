import { define } from "@aether/core";
import type { Order } from "#contracts/order.contract";

export const OrdersPage = define.page({
  route: "/orders",
  intent: "List orders.",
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

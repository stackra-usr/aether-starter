import { define } from "@aether/core";
import type { OrderTableProps } from "#types/table.type";

export const OrdersPage = define.page({
  route: "/orders",
  intent: "Order list.",
  view(props: OrderTableProps) {
    return {
      type: "column",
      children: [
        { type: "heading", props: { value: "Orders" } },
        {
          type: "list",
          props: {
            items: props.orders.map((o) => ({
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

import { define } from "@aether/core";
import type { DashboardStats } from "#types/stats.type";

export const DashboardPage = define.page({
  route: "/",
  intent: "Dashboard home.",
  view(stats: DashboardStats) {
    return {
      type: "column",
      children: [
        { type: "heading", props: { value: "Dashboard" } },
        {
          type: "grid",
          props: { columns: 3 },
          children: [
            {
              type: "section",
              children: [
                { type: "text", props: { value: "Revenue" } },
                { type: "heading", props: { value: `$${stats.revenue}` } },
              ],
            },
            {
              type: "section",
              children: [
                { type: "text", props: { value: "Orders" } },
                { type: "heading", props: { value: String(stats.orders) } },
              ],
            },
            {
              type: "section",
              children: [
                { type: "text", props: { value: "Customers" } },
                { type: "heading", props: { value: String(stats.customers) } },
              ],
            },
          ],
        },
      ],
    };
  },
});

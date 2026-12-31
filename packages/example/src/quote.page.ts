import { define } from "@aether/core";

export const QuotePage = define.page({
  route: "/quote",
  intent: "Show a shipping quote.",
  view() {
    return {
      type: "column",
      children: [
        { type: "text", props: { value: "Shipping" } },
        { type: "text-input", props: { name: "subtotal" } },
        { type: "button", props: { label: "Get quote" } },
      ],
    };
  },
});

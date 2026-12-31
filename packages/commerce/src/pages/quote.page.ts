import { define } from "@aether/core";
import type { ShippingInput } from "#contracts/shipping.contract";

export const QuotePage = define.page({
  route: "/quote",
  intent: "Show a shipping quote.",
  view(state: Partial<ShippingInput>) {
    return {
      type: "column",
      children: [
        { type: "heading", props: { value: "Shipping Quote" } },
        { type: "number-input", props: { name: "subtotalCents", label: "Subtotal", value: state.subtotalCents } },
        { type: "button", props: { label: "Calculate", action: "calculate" } },
      ],
    };
  },
});

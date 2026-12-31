/**
 * Quote page.
 */
import type { SchemaNode } from "@aether/contracts";

export interface QuoteState {
  subtotalCents: number;
}

export const QuotePage = {
  route: "/quote",
  intent: "Shipping quote form.",
  view(state: QuoteState): SchemaNode {
    return {
      type: "column",
      children: [
        { type: "heading", props: { value: "Shipping Quote" } },
        { type: "text", props: { value: `Subtotal: $${state.subtotalCents / 100}` } },
        { type: "number-input", props: { name: "subtotal", label: "Subtotal (cents)" } },
        { type: "button", props: { label: "Calculate" } },
      ],
    };
  },
};

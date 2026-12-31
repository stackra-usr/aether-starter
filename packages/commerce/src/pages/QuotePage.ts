/**
 * Quote page.
 */
import { column, heading, text, numberInput, button, section } from "@aether/ui";
import type { SchemaNode } from "@aether/contracts";

export interface QuoteState {
  subtotalCents: number;
  shippingCents?: number;
}

export const QuotePage = {
  route: "/quote",
  intent: "Shipping quote form.",
  view(state: QuoteState): SchemaNode {
    return column(
      heading("Shipping Quote"),
      section(
        text(`Subtotal: $${(state.subtotalCents / 100).toFixed(2)}`),
        state.shippingCents !== undefined
          ? text(`Shipping: $${(state.shippingCents / 100).toFixed(2)}`)
          : text("Enter subtotal to calculate shipping"),
      ),
      numberInput("subtotal", "Subtotal (cents)", state.subtotalCents),
      button("Calculate", "calculate", "primary"),
    );
  },
};

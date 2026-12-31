import { define } from "@aether/core";
import type { QuotePageProps } from "#types/quote.type";

/**
 * Quote page.
 *
 * Shows a shipping quote form.
 */
export const QuotePage = define.page({
  route: "/quote",
  intent: "Show a shipping quote.",
  view(props: QuotePageProps) {
    return {
      type: "column",
      children: [
        { type: "text", props: { value: "Shipping" } },
        { type: "text-input", props: { name: "subtotal", value: props.initialSubtotal } },
        { type: "button", props: { label: "Get quote" } },
      ],
    };
  },
});

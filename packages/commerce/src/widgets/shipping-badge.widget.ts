/**
 * Shipping badge widget.
 * Shows shipping status as a badge.
 */
import { define } from "@aether/core";
import type { ShippingResult } from "#contracts/shipping.contract";

export const ShippingBadge = define.widget({
  owner: "commerce",
  intent: "Show shipping status.",
  /**
   * Render the shipping badge.
   * @param result - Shipping calculation result.
   * @returns Badge schema node.
   */
  view(result: ShippingResult) {
    return {
      type: "badge",
      props: {
        value: result.free ? "Free shipping" : `$${result.costCents / 100}`,
        variant: result.free ? "success" : "default",
      },
    };
  },
});

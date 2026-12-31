/**
 * Shipping rule.
 * Free shipping at or above the threshold; otherwise the flat fee.
 */
import { define, ok } from "@aether/core";
import type { ShippingInput, ShippingResult } from "#contracts/shipping.contract";

export const ShippingRule = define.rule({
  owner: "commerce",
  intent: "Free shipping at or above the threshold.",
  /**
   * Calculate shipping cost.
   * @param input - Subtotal, threshold, and fee.
   * @returns Shipping result with cost and free flag.
   */
  run(input: ShippingInput) {
    const costCents = input.subtotalCents >= input.threshold ? 0 : input.fee;
    return ok({ costCents, free: costCents === 0 } satisfies ShippingResult);
  },
});

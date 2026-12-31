import { define, ok } from "@aether/core";
import type { ShippingInput, ShippingResult } from "#types/shipping.type";

/**
 * Shipping rule.
 *
 * Free shipping at or above the threshold; otherwise the flat fee.
 */
export const ShippingRule = define.rule({
  owner: "commerce",
  intent: "Free shipping at or above the threshold.",
  run(input: ShippingInput) {
    const costCents = input.subtotalCents >= input.threshold ? 0 : input.fee;
    const result: ShippingResult = { costCents, free: costCents === 0 };
    return ok(result);
  },
});

/**
 * Shipping rule.
 * Uses @aether/events to emit when shipping is calculated.
 */
import { define, ok } from "@aether/core";
import { events } from "@aether/events";
import type { ShippingInput, ShippingResult } from "#contracts/shipping.contract";

export const ShippingRule = define.rule({
  owner: "commerce",
  intent: "Free shipping at or above the threshold.",
  /**
   * Calculate shipping cost.
   * @param input - Subtotal, threshold, and fee.
   * @returns Shipping result.
   */
  run(input: ShippingInput) {
    const costCents = input.subtotalCents >= input.threshold ? 0 : input.fee;
    const result: ShippingResult = { costCents, free: costCents === 0 };
    events.emit("shipping.calculated", result);
    return ok(result);
  },
});

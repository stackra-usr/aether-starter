/**
 * Shipping rule.
 */
import { ok, err } from "@aether/contracts";
import type { Result } from "@aether/contracts";

export interface ShippingInput {
  subtotalCents: number;
  thresholdCents: number;
  feeCents: number;
}

export const ShippingRule = {
  owner: "commerce",
  intent: "Free shipping at or above threshold.",
  run(input: ShippingInput): Result<number> {
    if (input.subtotalCents < 0) return err("Subtotal cannot be negative");
    return ok(input.subtotalCents >= input.thresholdCents ? 0 : input.feeCents);
  },
};

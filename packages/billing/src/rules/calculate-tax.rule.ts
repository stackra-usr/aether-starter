/**
 * Tax calculation rule.
 * Calculates tax on an amount.
 */
import { define, ok } from "@aether/core";

export const CalculateTaxRule = define.rule({
  owner: "billing",
  intent: "Calculate tax on amount.",
  /**
   * Calculate tax.
   * @param amount - Base amount in cents.
   * @param rate - Tax rate (0.0 to 1.0).
   * @returns Tax amount in cents.
   */
  run(amount: number, rate: number) {
    return ok(Math.round(amount * rate));
  },
});

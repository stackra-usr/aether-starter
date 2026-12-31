import { define, ok } from "@aether/core";

export const CalculateTaxRule = define.rule({
  owner: "billing",
  intent: "Calculate tax on amount.",
  run(amount: number, rate: number) {
    return ok(Math.round(amount * rate));
  },
});

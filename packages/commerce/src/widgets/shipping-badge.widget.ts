import { define } from "@aether/core";
import type { ShippingResult } from "#contracts/shipping.contract";

export const ShippingBadge = define.widget({
  owner: "commerce",
  intent: "Show shipping status.",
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

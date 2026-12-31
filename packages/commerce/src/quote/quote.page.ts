import { define, view } from "@aether/core";

type QuoteState = {
  quantity: number;
  total: number;
  canCheckout: boolean;
};

export const QuotePage = define.page({
  owner: "commerce",
  route: "/quote",
  intent: "Let the user change quantity and see the total.",

  view(state: QuoteState) {
    return view("column", [
      view("number-input", { bind: "quantity", label: "Quantity" }),
      view("text", { text: `Total: $${(state.total / 100).toFixed(2)}` }),
      view("button", {
        label: "Checkout",
        action: "checkout",
        disabled: !state.canCheckout,
      }),
    ]);
  },
});

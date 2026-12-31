/**
 * Shipping calculation input.
 * Crosses the boundary between the rule and the page.
 */
export interface ShippingInput {
  subtotalCents: number;
  threshold: number;
  fee: number;
}

export interface ShippingResult {
  costCents: number;
  free: boolean;
}

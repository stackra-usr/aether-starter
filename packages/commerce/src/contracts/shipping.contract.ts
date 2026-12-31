/**
 * Shipping calculation input.
 * Crosses the boundary between rules and pages.
 */
export interface ShippingInput {
  /** Subtotal in cents. */
  subtotalCents: number;
  /** Free shipping threshold in cents. */
  threshold: number;
  /** Flat fee in cents when below threshold. */
  fee: number;
}

/**
 * Shipping calculation result.
 */
export interface ShippingResult {
  /** Shipping cost in cents. Zero if free. */
  costCents: number;
  /** Whether shipping is free. */
  free: boolean;
}

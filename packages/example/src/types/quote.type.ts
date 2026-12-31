/**
 * Quote page props.
 */
export interface QuotePageProps {
  /** Initial subtotal value. */
  initialSubtotal?: number;
}

/**
 * Quote form state.
 */
export interface QuoteFormState {
  /** Subtotal input value. */
  subtotal: string;
  /** Calculated shipping cost. */
  shippingCost: number | null;
}

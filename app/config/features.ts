/**
 * Feature flags configuration.
 * Uses @aether/features.
 */
import { createFeatures } from "@aether/features";

export const features = createFeatures({
  experimental: false,
  analytics: false,
  darkMode: true,
});

export default {
  /** Check if a feature is enabled. */
  isEnabled: (name: string) => features.isEnabled(name),

  /** Enable a feature. */
  enable: (name: string) => features.enable(name),

  /** Disable a feature. */
  disable: (name: string) => features.disable(name),
};

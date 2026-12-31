/**
 * Feature flags configuration.
 */
import { envBool } from "@aether/contracts";

export default {
  flags: {
    darkMode: envBool("FEATURE_DARK_MODE", false),
    betaFeatures: envBool("FEATURE_BETA", false),
    analytics: envBool("FEATURE_ANALYTICS", false),
  },
};

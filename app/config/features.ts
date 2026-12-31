/**
 * Feature flags configuration.
 */
import { envBool } from "../src/env";

export default {
  flags: {
    darkMode: envBool("FEATURE_DARK_MODE", false),
    betaFeatures: envBool("FEATURE_BETA", false),
    analytics: envBool("FEATURE_ANALYTICS", false),
  },
};

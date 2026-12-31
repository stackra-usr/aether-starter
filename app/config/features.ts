/**
 * Feature flags configuration.
 */
export default {
  flags: {
    darkMode: process.env.FEATURE_DARK_MODE === "true",
    betaFeatures: process.env.FEATURE_BETA === "true",
    analytics: process.env.FEATURE_ANALYTICS === "true",
  },
};

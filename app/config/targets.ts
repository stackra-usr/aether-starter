/**
 * Target platforms configuration.
 * Which hosts to build and run.
 */
export default {
  /** Enabled targets. */
  enabled: ["web", "desktop", "mobile"],

  /** Web host settings. */
  web: {
    port: 3000,
    host: "localhost",
  },

  /** Desktop host settings. */
  desktop: {
    width: 1280,
    height: 800,
    title: "Example",
  },

  /** Mobile host settings. */
  mobile: {
    orientation: "portrait",
  },
};

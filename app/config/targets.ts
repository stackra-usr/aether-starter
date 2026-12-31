/**
 * Target platforms configuration.
 * Uses @aether/env for environment variables.
 */
import { env, envNumber } from "@aether/env";

export default {
  /** Enabled targets. */
  enabled: ["web", "desktop", "mobile"] as const,

  /** Web host settings. */
  web: {
    port: envNumber("WEB_PORT", 3000),
    host: env("WEB_HOST", "localhost"),
  },

  /** Desktop host settings. */
  desktop: {
    width: envNumber("DESKTOP_WIDTH", 1280),
    height: envNumber("DESKTOP_HEIGHT", 800),
    title: env("APP_NAME", "Example"),
  },

  /** Mobile host settings. */
  mobile: {
    orientation: env("MOBILE_ORIENTATION", "portrait"),
  },
};

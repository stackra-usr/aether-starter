/**
 * Target configuration.
 */
import { env, envNumber } from "@aether/contracts";

export default {
  web: {
    port: envNumber("WEB_PORT", 3000),
    host: env("WEB_HOST", "localhost"),
  },
  desktop: {
    width: envNumber("DESKTOP_WIDTH", 1200),
    height: envNumber("DESKTOP_HEIGHT", 800),
    title: env("DESKTOP_TITLE", "Aether"),
  },
  mobile: {
    orientation: env("MOBILE_ORIENTATION", "portrait"),
  },
};

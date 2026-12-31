/**
 * App configuration.
 */
import { env, envBool } from "@aether/contracts";

export default {
  name: env("APP_NAME", "example"),
  env: env("APP_ENV", "development"),
  debug: envBool("APP_DEBUG", true),
  url: env("APP_URL", "http://localhost:3000"),
  timezone: env("APP_TIMEZONE", "UTC"),
  locale: env("APP_LOCALE", "en"),
};

/**
 * App configuration.
 * Uses @aether/env for environment variables.
 */
import { env, envBool } from "@aether/env";

export default {
  /** Application name. */
  name: env("APP_NAME", "example"),

  /** Application version. */
  version: env("APP_VERSION", "0.0.1"),

  /** Environment. */
  env: env("APP_ENV", "development"),

  /** Debug mode. */
  debug: envBool("APP_DEBUG", true),

  /** Default locale. */
  locale: env("APP_LOCALE", "en"),

  /** Timezone. */
  timezone: env("APP_TIMEZONE", "UTC"),
};

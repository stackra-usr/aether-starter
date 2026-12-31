/**
 * Logging configuration.
 * Uses @aether/env for environment variables.
 */
import { env, envBool } from "@aether/env";

export default {
  /** Log level. */
  level: env("LOG_LEVEL", "info") as "debug" | "info" | "warn" | "error",

  /** Log to console. */
  console: envBool("LOG_CONSOLE", true),

  /** Log to file. */
  file: envBool("LOG_FILE", false),

  /** Log file path. */
  filePath: env("LOG_FILE_PATH", "./logs/app.log"),
};

/**
 * Logging configuration.
 */
import { env } from "@aether/contracts";

export default {
  default: env("LOG_CHANNEL", "console"),
  channels: {
    console: {
      driver: "console",
      level: env("LOG_LEVEL", "debug"),
    },
    file: {
      driver: "file",
      path: env("LOG_PATH", "./logs/app.log"),
      level: env("LOG_LEVEL", "debug"),
    },
  },
};

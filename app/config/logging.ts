/**
 * Logging configuration.
 */
export default {
  default: process.env.LOG_CHANNEL ?? "console",
  channels: {
    console: {
      driver: "console",
      level: process.env.LOG_LEVEL ?? "debug",
    },
    file: {
      driver: "file",
      path: process.env.LOG_PATH ?? "./logs/app.log",
      level: process.env.LOG_LEVEL ?? "debug",
    },
  },
};

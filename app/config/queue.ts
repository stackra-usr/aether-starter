/**
 * Queue configuration.
 */
import { env, envNumber } from "../src/env";

export default {
  default: env("QUEUE_DRIVER", "sync"),
  connections: {
    sync: {
      driver: "sync",
    },
    redis: {
      driver: "redis",
      host: env("REDIS_HOST", "localhost"),
      port: envNumber("REDIS_PORT", 6379),
    },
  },
};

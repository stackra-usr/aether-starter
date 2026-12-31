/**
 * Cache configuration.
 */
import { env, envNumber } from "../src/env";

export default {
  default: env("CACHE_DRIVER", "memory"),
  stores: {
    memory: {
      driver: "memory",
    },
    redis: {
      driver: "redis",
      host: env("REDIS_HOST", "localhost"),
      port: envNumber("REDIS_PORT", 6379),
    },
  },
  prefix: env("CACHE_PREFIX", "aether_"),
};

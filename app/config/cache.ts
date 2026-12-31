/**
 * Cache configuration.
 */
export default {
  default: process.env.CACHE_DRIVER ?? "memory",
  stores: {
    memory: {
      driver: "memory",
    },
    redis: {
      driver: "redis",
      host: process.env.REDIS_HOST ?? "localhost",
      port: Number(process.env.REDIS_PORT ?? 6379),
    },
  },
  prefix: process.env.CACHE_PREFIX ?? "aether_",
};

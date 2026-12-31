/**
 * Queue configuration.
 */
export default {
  default: process.env.QUEUE_DRIVER ?? "sync",
  connections: {
    sync: {
      driver: "sync",
    },
    redis: {
      driver: "redis",
      host: process.env.REDIS_HOST ?? "localhost",
      port: Number(process.env.REDIS_PORT ?? 6379),
    },
  },
};

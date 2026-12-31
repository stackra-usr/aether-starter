/**
 * Auth configuration.
 */
export default {
  session: {
    driver: process.env.SESSION_DRIVER ?? "memory",
    lifetime: Number(process.env.SESSION_LIFETIME ?? 120),
  },
  providers: {
    users: {
      driver: "database",
      table: "users",
    },
  },
};

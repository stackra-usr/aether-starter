/**
 * Auth configuration.
 */
import { env, envNumber, secret } from "@aether/contracts";

export default {
  session: {
    driver: env("SESSION_DRIVER", "memory"),
    lifetime: envNumber("SESSION_LIFETIME", 120),
    secret: secret("SESSION_SECRET", "dev-secret"),
  },
  providers: {
    users: {
      driver: "database",
      table: "users",
    },
  },
};

/**
 * Auth configuration.
 * Uses @aether/env for environment variables.
 */
import { env, envNumber, envBool } from "@aether/env";

export default {
  /** Auth enabled. */
  enabled: envBool("AUTH_ENABLED", true),

  /** Session duration in seconds. */
  sessionDuration: envNumber("AUTH_SESSION_DURATION", 86400),

  /** Login route. */
  loginRoute: env("AUTH_LOGIN_ROUTE", "/login"),

  /** Redirect after login. */
  redirectAfterLogin: env("AUTH_REDIRECT_AFTER_LOGIN", "/"),

  /** Redirect after logout. */
  redirectAfterLogout: env("AUTH_REDIRECT_AFTER_LOGOUT", "/login"),
};

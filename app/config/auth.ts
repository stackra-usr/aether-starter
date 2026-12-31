/**
 * Auth configuration.
 * Authentication and session settings.
 */
export default {
  /** Auth enabled. */
  enabled: true,

  /** Session duration in seconds. */
  sessionDuration: 86400,

  /** Login route. */
  loginRoute: "/login",

  /** Redirect after login. */
  redirectAfterLogin: "/",

  /** Redirect after logout. */
  redirectAfterLogout: "/login",
};

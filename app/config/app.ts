/**
 * App configuration.
 */
export default {
  name: process.env.APP_NAME ?? "example",
  env: process.env.APP_ENV ?? "development",
  debug: process.env.APP_DEBUG === "true",
  url: process.env.APP_URL ?? "http://localhost:3000",
  timezone: process.env.APP_TIMEZONE ?? "UTC",
  locale: process.env.APP_LOCALE ?? "en",
};

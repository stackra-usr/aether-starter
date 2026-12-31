/**
 * Target configuration.
 */
export default {
  web: {
    port: Number(process.env.WEB_PORT ?? 3000),
    host: process.env.WEB_HOST ?? "localhost",
  },
  desktop: {
    width: Number(process.env.DESKTOP_WIDTH ?? 1200),
    height: Number(process.env.DESKTOP_HEIGHT ?? 800),
    title: process.env.DESKTOP_TITLE ?? "Aether",
  },
  mobile: {
    orientation: process.env.MOBILE_ORIENTATION ?? "portrait",
  },
};

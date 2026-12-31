/**
 * App entry point.
 * Wires domain packages and starts hosts.
 * Uses all Aether foundation packages.
 */
import { logger } from "@aether/logging";
import { events } from "@aether/events";
import { i18n } from "@aether/i18n";
import { cache } from "@aether/cache";
import { isProduction } from "@aether/config";
import config from "../aether.config";
import appConfig from "../config/app";
import targetsConfig from "../config/targets";
import featuresConfig from "../config/features";
import { QuotePage, OrdersPage } from "@example/commerce";
import { LoginPage } from "@example/auth";
import { InvoicesPage } from "@example/billing";

/** All registered pages. */
const pages = [QuotePage, OrdersPage, LoginPage, InvoicesPage];

// Log startup
logger.info(`Starting ${appConfig.name}`, { env: appConfig.env });
logger.info(`Targets: ${config.targets.join(", ")}`);
logger.info(`Pages: ${pages.map((p) => p.route).join(", ")}`);

// Check production
if (isProduction()) {
  logger.info("Running in production mode");
}

// Check features
if (featuresConfig.isEnabled("darkMode")) {
  logger.info("Dark mode enabled");
}

// i18n
logger.info(`Locale: ${i18n.locale}`);
logger.info(`Login label: ${i18n.t("auth.login")}`);

// Cache example
cache.set("app:started", Date.now(), 3600);

// Events
events.on("app.ready", () => {
  logger.info(`Ready on http://${targetsConfig.web.host}:${targetsConfig.web.port}`);
});

events.emit("app.ready", {});

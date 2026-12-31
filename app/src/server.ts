/**
 * App entry point.
 * Wires domain packages and starts hosts.
 */
import config from "../aether.config";
import { QuotePage, OrdersPage } from "@example/commerce";
import { LoginPage } from "@example/auth";
import { InvoicesPage } from "@example/billing";

/** All registered pages. */
const pages = [QuotePage, OrdersPage, LoginPage, InvoicesPage];

console.log(`Aether ${config.name}`);
console.log("Targets:", config.targets.join(", "));
console.log("Pages:", pages.map((p) => p.route).join(", "));
console.log("Ready on http://localhost:3000");

import { QuotePage, ShippingRule } from "@example/commerce";
import { ContactPage, OrdersPage } from "@example/ui";
import { DashboardPage } from "@example/dashboard";

const pages = [DashboardPage, QuotePage, ContactPage, OrdersPage];
const rules = [ShippingRule];

console.log("Aether example app");
console.log("Pages:", pages.map((p) => p.route).join(", "));
console.log("Rules:", rules.length);
console.log("Ready on http://localhost:3000");

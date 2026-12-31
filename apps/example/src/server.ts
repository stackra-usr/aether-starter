import { QuotePage, OrdersPage, ShippingRule, OrdersQuery, ShippingBadge } from "@example/commerce";

const pages = [QuotePage, OrdersPage];
const rules = [ShippingRule];
const queries = [OrdersQuery];
const widgets = [ShippingBadge];

console.log("Aether example app");
console.log("Pages:", pages.map((p) => p.route).join(", "));
console.log("Rules:", rules.length);
console.log("Queries:", queries.length);
console.log("Widgets:", widgets.length);
console.log("Ready on http://localhost:3000");

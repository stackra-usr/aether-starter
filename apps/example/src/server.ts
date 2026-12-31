import { QuotePage, OrdersPage } from "@example/commerce";
import { LoginPage } from "@example/auth";
import { InvoicesPage } from "@example/billing";

const pages = [QuotePage, OrdersPage, LoginPage, InvoicesPage];

console.log("Aether example app");
console.log("Pages:", pages.map((p) => p.route).join(", "));
console.log("Ready on http://localhost:3000");

/**
 * App entry point.
 * Renders pages using the web host.
 */
import { createServer } from "node:http";
import { renderPage } from "@aether/host-web";
import { logger } from "@aether/logging";
import { QuotePage } from "@example/commerce";
import { LoginPage } from "@example/auth";
import { InvoicesPage } from "@example/billing";
import targetsConfig from "../config/targets";

/** Page registry. */
const pages = new Map([
  ["/", { page: QuotePage, title: "Quote" }],
  ["/quote", { page: QuotePage, title: "Quote" }],
  ["/login", { page: LoginPage, title: "Login" }],
  ["/invoices", { page: InvoicesPage, title: "Invoices" }],
]);

/** Sample data. */
const sampleData: Record<string, unknown> = {
  "/": { subtotalCents: 5000 },
  "/quote": { subtotalCents: 5000 },
  "/login": {},
  "/invoices": [
    { id: "INV-001", customerId: "1", amount: 100, status: "paid", dueDate: "2026-01-15" },
    { id: "INV-002", customerId: "2", amount: 250, status: "sent", dueDate: "2026-02-01" },
  ],
};

const server = createServer((req, res) => {
  const url = req.url ?? "/";
  const entry = pages.get(url);

  if (!entry) {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end(renderPage({ type: "text", props: { value: "Not found" } }, { title: "404" }));
    return;
  }

  const schema = entry.page.view(sampleData[url] ?? {});
  const html = renderPage(schema, { title: entry.title });

  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(html);
});

const { port, host } = targetsConfig.web;
server.listen(port, host, () => {
  logger.info(`Ready on http://${host}:${port}`);
  logger.info("Routes: /, /quote, /login, /invoices");
});

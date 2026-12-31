/**
 * App server.
 * Renders pages using @aether/ui-react or HTML.
 */
import { createServer } from "node:http";
import { QuotePage, ShippingRule } from "@example/commerce";
import { LoginPage } from "@example/auth";
import { InvoicesPage } from "@example/billing";
import { ok } from "@aether/contracts";

const pages = new Map([
  ["/", QuotePage],
  ["/quote", QuotePage],
  ["/login", LoginPage],
  ["/invoices", InvoicesPage],
]);

const sampleData: Record<string, unknown> = {
  "/": { subtotalCents: 5000 },
  "/quote": { subtotalCents: 5000 },
  "/login": {},
  "/invoices": [
    { id: "INV-001", customer: "Alice", amount: 100, status: "paid" },
    { id: "INV-002", customer: "Bob", amount: 250, status: "pending" },
  ],
};

function renderToHtml(node: { type: string; props?: Record<string, unknown>; children?: unknown[] }): string {
  const children = ((node.children ?? []) as { type: string; props?: Record<string, unknown>; children?: unknown[] }[])
    .map(renderToHtml).join("");
  const props = node.props ?? {};

  switch (node.type) {
    case "column": return `<div style="display:flex;flex-direction:column;gap:8px">${children}</div>`;
    case "row": return `<div style="display:flex;flex-direction:row;gap:8px">${children}</div>`;
    case "section": return `<section style="padding:16px;border:1px solid #ddd;border-radius:8px;margin:8px 0">${children}</section>`;
    case "text": return `<span>${props.value ?? ""}</span>`;
    case "heading": return `<h1 style="margin:0 0 16px">${props.value ?? ""}</h1>`;
    case "text-input": return `<input name="${props.name ?? ""}" placeholder="${props.label ?? ""}" style="padding:8px;border:1px solid #ddd;border-radius:4px;margin:4px 0" />`;
    case "number-input": return `<input type="number" name="${props.name ?? ""}" placeholder="${props.label ?? ""}" value="${props.value ?? ""}" style="padding:8px;border:1px solid #ddd;border-radius:4px;margin:4px 0" />`;
    case "button": return `<button style="padding:8px 16px;background:#3b82f6;color:white;border:none;border-radius:4px;cursor:pointer;margin:8px 0">${props.label ?? "Button"}</button>`;
    case "table":
      const cols = (props.columns as { key: string; label: string }[]) ?? [];
      const rows = (props.rows as Record<string, unknown>[]) ?? [];
      return `<table style="width:100%;border-collapse:collapse"><thead><tr>${cols.map(c => `<th style="text-align:left;padding:8px;border-bottom:2px solid #ddd">${c.label}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${cols.map(c => `<td style="padding:8px;border-bottom:1px solid #eee">${r[c.key] ?? ""}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    default: return `<div>${children}</div>`;
  }
}

const server = createServer((req, res) => {
  const url = req.url ?? "/";
  const page = pages.get(url);

  if (!page) {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end("<h1>404 Not Found</h1>");
    return;
  }

  const schema = page.view(sampleData[url] ?? {});
  const body = renderToHtml(schema as { type: string; props?: Record<string, unknown>; children?: unknown[] });

  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aether</title>
  <style>body { font-family: system-ui; margin: 0; padding: 24px; background: #f9fafb; }</style>
</head>
<body>${body}</body>
</html>`);
});

server.listen(3000, () => {
  console.log("Ready on http://localhost:3000");
  console.log("Routes: /, /quote, /login, /invoices");
});

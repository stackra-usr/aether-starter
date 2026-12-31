import { createServer } from "node:http";
import { QuotePage } from "@starter/commerce";

const port = Number(process.env.PORT ?? 3000);

const server = createServer((_req, res) => {
  const page = QuotePage;
  const body = `<!doctype html>
<html>
<head><meta charset="utf-8"><title>${page.route}</title></head>
<body>
  <h1>Aether</h1>
  <p>Host: web</p>
  <p>Page: ${page.route}</p>
  <pre>${JSON.stringify(page, null, 2)}</pre>
</body>
</html>`;
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(body);
});

server.listen(port, () => {
  console.log(`web  http://localhost:${port}`);
});

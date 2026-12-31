import { createServer } from "node:http";
import { QuotePage } from "@example/commerce";

const port = Number(process.env.PORT ?? 3000);

const server = createServer((_req, res) => {
  const body = `<!doctype html>
<html>
<head><meta charset="utf-8"><title>Aether</title></head>
<body>
  <h1>Aether</h1>
  <p>Example app</p>
  <pre>${JSON.stringify(QuotePage, null, 2)}</pre>
</body>
</html>`;
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(body);
});

server.listen(port, () => {
  console.log(`app  http://localhost:${port}`);
});

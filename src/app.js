import http from "node:http";

/**
 * Creates the HTTP request handler without binding a port,
 * making it easy to test cleanly in CI.
 */
export function createApp() {
  return http.createServer((req, res) => {
    const url = new URL(req.url || "/", "http://localhost");

    if (req.method === "GET" && url.pathname === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "ok" }));
      return;
    }

    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          service: "ci-cd-node-lab",
          version: process.env.APP_VERSION || "dev",
          environment: process.env.NODE_ENV || "local",
        })
      );
      return;
    }

    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not Found" }));
  });
}

const http = require("http");

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";

function json(res, statusCode, body) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

const server = http.createServer((req, res) => {
  const path = req.url.split("?")[0];

  if (req.method === "GET" && path === "/health") {
    return json(res, 200, {
      status: "ok",
      service: "disponibilidad-backend",
      env: NODE_ENV,
      time: new Date().toISOString()
    });
  }

  if (req.method === "GET" && path === "/spaces") {
    return json(res, 200, {
      spaces: [
        { id: 101, zone: "A", available: true },
        { id: 102, zone: "A", available: false }
      ]
    });
  }

  return json(res, 404, { error: "not_found", path });
});

server.listen(PORT, () => {
  console.log(`disponibilidad-backend listening on ${PORT}`);
});

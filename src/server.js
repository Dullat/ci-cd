import { createApp } from "./app.js";

const port = Number(process.env.PORT) || 3001;
const server = createApp();

server.listen(port, "0.0.0.0", () => {
  console.log(`Server listening on port ${port}`);
});

// Graceful shutdown: cloud platforms (ECS, Cloud Run) send SIGTERM before killing a container
function shutdown(signal) {
  console.log(`Received ${signal}, shutting down gracefully...`);
  server.close(() => {
    process.exit(0);
  });
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

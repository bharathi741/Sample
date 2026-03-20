const express = require("express");
const client = require("prom-client");

const app = express();

// Create a Counter metric
const requestCounter = new client.Counter({
  name: "requests_total",
  help: "Total number of requests",
});

// API endpoint
app.get("/", (req, res) => {
  requestCounter.inc(); // Increment counter
  res.send("Trading Service Running");
});

// Metrics endpoint for Prometheus
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

// Start server
app.listen(3000, () => {
  console.log("Trading service running on port 3000");
});
const express = require("express");
const cors = require("cors");
const errorHandler = require("./middleware/errorHandler");
const { isDatabaseConnected } = require("./config/db");
const ConnectionCheck = require("./models/ConnectionCheck.model");

// Only the React app on this address may call the backend from a browser.
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:5173";

const app = express();

app.use(cors({ origin: FRONTEND_ORIGIN }));
app.use(express.json());

// Health check: reports the server and database status.
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Express backend is running",
    database: isDatabaseConnected() ? "connected" : "disconnected",
    time: new Date().toISOString(),
  });
});

// Database test: writes one document, then reads back how many exist and the latest one.
app.get("/api/db-check", async (req, res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({ error: "Database is not connected" });
    }

    const saved = await ConnectionCheck.create({
      note: `Check at ${new Date().toISOString()}`,
    });

    const total = await ConnectionCheck.countDocuments();
    const latest = await ConnectionCheck.findById(saved._id).lean();

    res.json({
      message: "Write and read succeeded",
      totalChecks: total,
      latest,
    });
  } catch (error) {
    next(error);
  }
});

// Any address that no route handled gets a clear JSON message.
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.originalUrl}` });
});

// Must be last: it catches errors from every route above.
app.use(errorHandler);

module.exports = app;
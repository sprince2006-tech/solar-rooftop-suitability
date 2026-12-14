const express = require("express");
const cors = require("cors");
const errorHandler = require("./middleware/errorHandler");

// Only the React app on this address may call the backend from a browser.
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:5173";

const app = express();

app.use(cors({ origin: FRONTEND_ORIGIN }));
app.use(express.json());

// Health check: the frontend uses this to show whether the backend is running.
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Express backend is running",
    time: new Date().toISOString(),
  });
});

// Any address that no route handled gets a clear JSON message.
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.originalUrl}` });
});

// Must be last: it catches errors from every route above.
app.use(errorHandler);

module.exports = app;

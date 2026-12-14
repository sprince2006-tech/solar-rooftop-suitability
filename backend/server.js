// Load settings from backend\.env before anything else reads process.env.
require("dotenv").config();

const app = require("./app");

const PORT = Number(process.env.PORT) || 5000;

const server = app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});

// Close the server cleanly when you press Ctrl + C in the terminal.
process.on("SIGINT", () => {
  server.close(() => process.exit(0));
});

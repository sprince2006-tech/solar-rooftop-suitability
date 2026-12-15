// Load settings from backend\.env before anything else reads process.env.
require("dotenv").config();

const app = require("./app");
const { connectDatabase } = require("./config/db");

const PORT = Number(process.env.PORT) || 5000;

async function start() {
  try {
    // Connect to MongoDB first. If this fails, the server should not start half-working.
    await connectDatabase();
  } catch (error) {
    console.error("Could not connect to MongoDB:", error.message);
    console.error("Check MONGODB_URI in backend\\.env and the Atlas Network Access list.");
    process.exit(1);
  }

  const server = app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`);
  });

  // Close the server cleanly when you press Ctrl + C.
  process.on("SIGINT", () => {
    server.close(() => process.exit(0));
  });
}

start();
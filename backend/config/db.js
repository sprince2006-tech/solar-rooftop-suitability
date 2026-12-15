const mongoose = require("mongoose");

// Connects to MongoDB Atlas. Throws a clear error if the setting is missing.
async function connectDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error("MONGODB_URI is not set. Add it to backend\\.env");
  }

  // Stop waiting after 10 seconds instead of hanging forever.
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });

  console.log(`MongoDB connected: database "${mongoose.connection.name}"`);
}

// Tells the rest of the app whether the database is reachable right now.
function isDatabaseConnected() {
  // readyState 1 means "connected" in Mongoose.
  return mongoose.connection.readyState === 1;
}

module.exports = { connectDatabase, isDatabaseConnected };

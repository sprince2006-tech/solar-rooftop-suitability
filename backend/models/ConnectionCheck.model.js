const mongoose = require("mongoose");

// A small test table. We write one row each time we check the connection.
// Later days will add real models such as Building, SolarCache, and Assessment.
const connectionCheckSchema = new mongoose.Schema(
  {
    note: { type: String, required: true, trim: true },
  },
  {
    timestamps: true,
    collection: "connection_checks",
  },
);

module.exports = mongoose.model("ConnectionCheck", connectionCheckSchema);

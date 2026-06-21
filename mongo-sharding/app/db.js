const mongoose = require("mongoose");

mongoose
  .connect("mongodb://127.0.0.1:27020/testdb", {
    serverSelectionTimeoutMS: 15000,
    socketTimeoutMS: 45000,
    retryWrites: true,
  })
  .then(() => console.log("✅ Connected to mongos"))
  .catch((err) => console.error("❌ Mongo error:", err));

module.exports = mongoose;

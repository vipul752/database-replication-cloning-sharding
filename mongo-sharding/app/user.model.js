const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  userId: Number,
  name: String,
});

module.exports = mongoose.model("User", UserSchema);

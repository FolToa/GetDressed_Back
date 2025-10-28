const mongoose = require("mongoose");

const clothSchema = new mongoose.Schema({
  type: { type: String, enum: ["top", "bottom", "shoes", "hat"], required: true },
  imageUrl: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Cloth", clothSchema);

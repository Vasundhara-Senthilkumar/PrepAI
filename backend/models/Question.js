const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  question:   { type: String, required: true },
  type:       { type: String, enum: ["HR", "Technical"], required: true },
  difficulty: { type: String, enum: ["Easy", "Medium", "Hard"] },
  topic:      { type: String, default: "" },
}, { timestamps: true });

module.exports = mongoose.model("Question", questionSchema);
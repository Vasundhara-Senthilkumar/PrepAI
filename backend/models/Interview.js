const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  type:       { type: String, enum: ["HR", "Technical", "Both"] },
  mode:       { type: String, enum: ["voice", "text"] },
  difficulty: { type: String, enum: ["Easy", "Medium", "Hard"] },
  jobRole:    { type: String, trim: true },
  resumeName: { type: String, trim: true },
  resumeText: { type: String, trim: true },
  questions: [{
    question:  String,
    answer:    String,
    relevance: Number,
    clarity:   Number,
    confidence:Number,
    tip:       String,
    score:     Number,
  }],
  totalScore: { type: Number, default: 0 },
  completed:  { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("Interview", interviewSchema);

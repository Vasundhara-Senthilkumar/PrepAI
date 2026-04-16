const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes      = require("./routes/authRoutes");
const interviewRoutes = require("./routes/interviewRoutes");
const feedbackRoutes  = require("./routes/feedbackRoutes");

const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));

app.use("/api/auth",      authRoutes);
app.use("/api/interview", interviewRoutes);
app.use("/api/feedback",  feedbackRoutes);

app.get("/", (req, res) => {
  res.json({ message: "InterviewAI API is running!" });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected!");
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => console.log("DB Error:", err));

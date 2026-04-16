const Interview = require("../models/Interview");
const { extractResumeText, generateQuestions } = require("../services/aiService");
exports.startInterview = async (req, res) => {
  try {
    const {
      type,
      mode,
      difficulty,
      jobRole,
      count = 6,
      resumeText = "",
      resumeName = "",
    } = req.body;

    const normalizedResumeText = String(resumeText).trim().slice(0, 12000);
    const normalizedCount = Math.min(Math.max(Number(count) || 6, 2), 10);

    const { questions } = await generateQuestions(
      type,
      difficulty,
      jobRole,
      normalizedCount,
      normalizedResumeText
    );

    const interview = await Interview.create({
      user:       req.user._id,
      type,
      mode,
      difficulty,
      jobRole,
      resumeName,
      resumeText: normalizedResumeText,
      questions:  questions.map((q) => ({ question: q.question || q })),
      completed:  false,
    });

    res.status(201).json(interview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.parseResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Resume file is required" });
    }

    const extractedText = await extractResumeText(req.file);

    res.json({
      resumeName: req.file.originalname,
      resumeText: extractedText.slice(0, 12000),
    });
  } catch (error) {
    res.status(400).json({ message: error.message || "Failed to parse resume file" });
  }
};

exports.getInterview = async (req, res) => {
  try {
    const interview = await Interview.findById(req.params.id);
    if (!interview)
      return res.status(404).json({ message: "Interview not found" });
    res.json(interview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getUserInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({ user: req.user._id })
      .sort({ createdAt: -1 });
    res.json(interviews);
  }  catch (error) {
    console.error("FULL ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

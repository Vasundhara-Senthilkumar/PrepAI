const Interview    = require("../models/Interview");
const { getFeedback } = require("../services/aiService");

exports.submitAnswer = async (req, res) => {
  try {
    const { interviewId, questionIndex, answer } = req.body;

    const interview = await Interview.findById(interviewId);
    if (!interview)
      return res.status(404).json({ message: "Interview not found" });

    const question = interview.questions[questionIndex].question;
    const feedback = await getFeedback(question, answer);

    const score = Math.round(
      (feedback.relevance + feedback.clarity + feedback.confidence) / 3
    );

    interview.questions[questionIndex].answer     = answer;
    interview.questions[questionIndex].relevance  = feedback.relevance;
    interview.questions[questionIndex].clarity    = feedback.clarity;
    interview.questions[questionIndex].confidence = feedback.confidence;
    interview.questions[questionIndex].tip        = feedback.tip;
    interview.questions[questionIndex].score      = score;

    const answered = interview.questions.filter((q) => q.score);
    interview.totalScore = Math.round(
      answered.reduce((sum, q) => sum + q.score, 0) / answered.length
    );

    if (questionIndex === interview.questions.length - 1) {
      interview.completed = true;
    }

    await interview.save();

    res.json({ feedback, score });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
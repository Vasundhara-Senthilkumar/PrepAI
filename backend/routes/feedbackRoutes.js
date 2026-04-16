const express = require("express");
const router  = express.Router();
const protect = require("../middleware/authMiddleware");
const { submitAnswer } = require("../controllers/feedbackController");

router.post("/submit", protect, submitAnswer);

module.exports = router;
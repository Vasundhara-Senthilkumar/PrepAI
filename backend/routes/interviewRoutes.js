const express = require("express");
const router  = express.Router();
const multer = require("multer");
const protect = require("../middleware/authMiddleware");
const {
  startInterview,
  getInterview,
  getUserInterviews,
  parseResume,
} = require("../controllers/interviewController");

const upload = multer({ storage: multer.memoryStorage() });

router.post("/start",  protect, startInterview);
router.post("/parse-resume", protect, upload.single("resume"), parseResume);
router.get("/all",     protect, getUserInterviews);
router.get("/:id",     protect, getInterview);

module.exports = router;

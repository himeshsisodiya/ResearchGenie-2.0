const express = require("express");

const router = express.Router();

const {
  generateSummary,
  chatWithPaper,
  extractPaperInfo,
  generateNotes,
  generateCitation,
  generateLiteratureReview,
  generatePresentation,
  generateResearchGap,
  comparePapers,
} = require("../controllers/aiController");

// AI Summary
router.post("/summary", generateSummary);

// Chat With Paper
router.post("/chat", chatWithPaper);

// Extract Paper Information
router.post("/extract", extractPaperInfo);

// Research Notes
router.post("/notes", generateNotes);

// Citation
router.post("/citation", generateCitation);

// Literature Review
router.post("/literature-review", generateLiteratureReview);

// Presentation
router.post("/presentation", generatePresentation);

// Research Gap
router.post("/research-gap", generateResearchGap);

// Compare Papers
router.post("/compare", comparePapers);

module.exports = router;
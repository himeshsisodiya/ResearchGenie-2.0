const express = require("express");

const router = express.Router();

const {
  generatePresentation,
} = require("../controllers/pptController");

router.post("/generate", generatePresentation);

module.exports = router;
const express = require("express");
const path = require("path");

const upload = require("../middleware/uploadMiddleware");
const readPDF = require("../utils/pdfReader");

const router = express.Router();

// ==========================================
// Upload PDF
// ==========================================

router.post("/", upload.single("pdf"), async (req, res) => {

  try {

    if (!req.file) {

      return res.status(400).json({

        success: false,

        message: "Please upload a PDF file.",

      });

    }

    const filePath = path.join(
      __dirname,
      "..",
      "uploads",
      req.file.filename
    );

    const pdfText = await readPDF(filePath);

    res.json({

      success: true,

      message: "PDF uploaded successfully.",

      filename: req.file.filename,

      preview: pdfText.substring(0, 1000),

      fullText: pdfText,

    });

  }

  catch (error) {

    console.error("Upload Error:", error);

    res.status(500).json({

      success: false,

      message: error.message || "Error reading PDF.",

    });

  }

});

module.exports = router;
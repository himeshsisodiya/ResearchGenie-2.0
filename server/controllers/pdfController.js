const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

// ==========================================
// Base URL
// ==========================================

const BASE_URL =
  process.env.BASE_URL ||
  "https://researchgenie-2-0.onrender.com";

// ==========================================
// Generate PDF
// ==========================================

async function generatePDF(req, res) {

  try {

    const { title, content } = req.body;

    if (!content) {

      return res.status(400).json({
        success: false,
        message: "No content received.",
      });

    }

    // ==========================================
    // Create Folder
    // ==========================================

    const pdfFolder = path.join(
      __dirname,
      "..",
      "generatedPDF"
    );

    if (!fs.existsSync(pdfFolder)) {

      fs.mkdirSync(pdfFolder, {
        recursive: true,
      });

    }

    // ==========================================
    // Create File
    // ==========================================

    const filename = `ResearchGenie_${Date.now()}.pdf`;

    const filepath = path.join(
      pdfFolder,
      filename
    );

    // ==========================================
    // Create PDF
    // ==========================================

    const doc = new PDFDocument({

      margin: 50,
      size: "A4",

    });

    const stream = fs.createWriteStream(filepath);

    doc.pipe(stream);

    // ==========================================
    // Title
    // ==========================================

    doc
      .fontSize(24)
      .fillColor("#0B5ED7")
      .text(
        title || "ResearchGenie Report",
        {
          align: "center",
        }
      );

    doc.moveDown();

    // ==========================================
    // Date
    // ==========================================

    doc
      .fontSize(12)
      .fillColor("gray")
      .text(
        `Generated on: ${new Date().toLocaleString()}`
      );

    doc.moveDown();

    // ==========================================
    // Content
    // ==========================================

    doc
      .fontSize(13)
      .fillColor("black")
      .text(content, {
        align: "left",
      });

    doc.end();

    // ==========================================
    // Response
    // ==========================================

    stream.on("finish", () => {


  console.log("========== PDF ==========");
  console.log("Saved at:", filepath);
  console.log("Exists:", fs.existsSync(filepath));
  console.log("=========================");

      res.json({

        success: true,

        download: `${BASE_URL}/generatedPDF/${filename}`,

      });

    });

  }

  catch (error) {

    console.error("PDF Error:", error);

    res.status(500).json({

      success: false,

      message: error.message,

    });

  }

}

module.exports = {

  generatePDF,

};
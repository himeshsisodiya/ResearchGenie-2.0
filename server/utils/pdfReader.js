const fs = require("fs").promises;
const pdfParse = require("pdf-parse");

// ==========================================
// Read PDF File
// ==========================================

async function readPDF(filePath) {

  try {

    const dataBuffer = await fs.readFile(filePath);

    const data = await pdfParse(dataBuffer);

    return data.text;

  }

  catch (error) {

    console.error("PDF Reader Error:", error);

    throw error;

  }

}

module.exports = readPDF;
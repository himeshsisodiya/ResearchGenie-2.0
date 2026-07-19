const { GoogleGenAI } = require("@google/genai");
const PptxGenJS = require("pptxgenjs");
const path = require("path");
const fs = require("fs");

// ==========================================
// Gemini
// ==========================================

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// ==========================================
// Base URL
// ==========================================

const BASE_URL =
  process.env.BASE_URL ||
  "https://researchgenie-2-0.onrender.com";

// ==========================================
// Generate Presentation
// ==========================================

async function generatePresentation(req, res) {

  try {

    const { text } = req.body;

    if (!text) {

      return res.status(400).json({
        success: false,
        message: "No paper text received.",
      });

    }

    const prompt = `
You are an expert research assistant.

Read the following research paper.

Create a professional PowerPoint presentation.

Generate exactly 10 slides.

Use this format ONLY.

Slide 1
Title:
Content:

Slide 2
Title:
Content:

...

Slide 10
Title:
Content:

Research Paper:

${text}
`;

    const response = await ai.models.generateContent({

      model: "gemini-3.1-flash-lite",

      contents: prompt,

    });

    const slidesText =
      response.text ||
      response.candidates?.[0]?.content?.parts?.[0]?.text ||
      "";

    const pptx = new PptxGenJS();

    pptx.layout = "LAYOUT_WIDE";
    pptx.author = "ResearchGenie";
    pptx.company = "ResearchGenie";
    pptx.subject = "Research Paper";
    pptx.title = "Research Presentation";

    const slides = slidesText
      .split(/Slide\s+\d+/i)
      .filter(Boolean);

    slides.forEach((slideData, index) => {

      const slide = pptx.addSlide();

      const lines = slideData.trim().split("\n");

      let title = `Slide ${index + 1}`;

      let body = "";

      lines.forEach((line) => {

        if (line.startsWith("Title:")) {

          title = line.replace("Title:", "").trim();

        }

        else if (line.startsWith("Content:")) {

          body += line.replace("Content:", "").trim() + "\n";

        }

        else {

          body += line + "\n";

        }

      });

      slide.addText(title, {

        x: 0.5,
        y: 0.3,
        w: 11,
        h: 0.5,

        fontSize: 24,
        bold: true,
        color: "003366",

      });

      slide.addText(body, {

        x: 0.6,
        y: 1,
        w: 11,
        h: 5,

        fontSize: 18,
        color: "333333",

        breakLine: true,

      });

    });

    const outputFolder = path.join(
      __dirname,
      "..",
      "presentations"
    );

    if (!fs.existsSync(outputFolder)) {

      fs.mkdirSync(outputFolder, {
        recursive: true,
      });

    }

    const filename = `presentation_${Date.now()}.pptx`;

    const filepath = path.join(
      outputFolder,
      filename
    );

    await pptx.writeFile({
      fileName: filepath,
    });
    console.log("Saved at:", filepath);

console.log("Exists:", fs.existsSync(filepath));

if (!fs.existsSync(filepath)) {
  return res.status(500).json({
    success: false,
    message: "PPT file was not created.",
  });
}

    console.log("Presentation Saved:", filepath);

    res.json({

      success: true,

      download: `${BASE_URL}/presentations/${filename}`,

    });

  }

  catch (error) {

    console.error("Presentation Error:", error);

    res.status(500).json({

      success: false,

      message: error.message,

    });

  }

}

module.exports = {

  generatePresentation,

};
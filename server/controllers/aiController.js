const { GoogleGenAI } = require("@google/genai");
const PptxGenJS = require("pptxgenjs");
const path = require("path");
const fs = require("fs");
// ==========================================
// Gemini AI Configuration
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
// Helper Function
// ==========================================

async function generateAIResponse(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-lite",
    contents: prompt,
  });

  return (
    response.text ||
    response.candidates?.[0]?.content?.parts?.[0]?.text ||
    "No response generated."
  );
}

// ==========================================
// Generate AI Summary
// ==========================================

async function generateSummary(req, res) {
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

Read the following research paper carefully.

Generate a professional report containing:

1. Executive Summary

2. Research Objective

3. Methodology

4. Important Results

5. Conclusion

Keep the response professional, clear and well formatted.

Research Paper:

${text}
`;

    const summary = await generateAIResponse(prompt);

    res.json({
      success: true,
      summary,
    });
  } catch (error) {
    console.error("Summary Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
// ==========================================
// Chat With Paper
// ==========================================

async function chatWithPaper(req, res) {
  try {
    const { text, question } = req.body;

    if (!text || !question) {
      return res.status(400).json({
        success: false,
        message: "Paper text or question missing.",
      });
    }

    const prompt = `
You are an AI Research Assistant.

Answer ONLY using the research paper.

If the answer cannot be found inside the paper, reply exactly:

"The paper does not contain this information."

------------------------------------------

Research Paper:

${text}

------------------------------------------

Question:

${question}

------------------------------------------

Answer:
`;

    const answer = await generateAIResponse(prompt);

    res.json({
      success: true,
      answer,
    });

  } catch (error) {

    console.error("Chat Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
}

// ==========================================
// Extract Complete Paper Information
// ==========================================

async function extractPaperInfo(req, res) {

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

Read the following research paper carefully.

Extract ALL possible information using the following headings.

------------------------------------------

Title

Authors

Affiliations

Corresponding Author

Journal

Publisher

Publication Year

Volume

Issue

Pages

DOI

ISSN

Keywords

Research Area

Research Objective

Problem Statement

Methodology

Algorithms Used

Models Used

Datasets Used

Materials Used

Experimental Setup

Performance Metrics

Results

Discussion

Advantages

Limitations

Future Scope

Applications

Funding

Conflicts of Interest

References Mentioned

------------------------------------------

Research Paper:

${text}
`;

    const info = await generateAIResponse(prompt);

    res.json({
      success: true,
      info,
    });

  } catch (error) {

    console.error("Paper Info Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

}
// ==========================================
// Generate Research Notes
// ==========================================

async function generateNotes(req, res) {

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

Read the following research paper carefully.

Prepare detailed study notes.

Use the following headings.

------------------------------------------

Title

Authors

Research Area

Keywords

Research Objective

Background

Literature Overview

Materials Used

Methodology

Experimental Procedure

Algorithms

Mathematical Models

Experimental Setup

Results

Discussion

Advantages

Limitations

Future Scope

Real World Applications

Important Viva Questions

Interview Questions

Key Takeaways

Conclusion

------------------------------------------

Research Paper:

${text}
`;

    const notes = await generateAIResponse(prompt);

    res.json({
      success: true,
      notes,
    });

  } catch (error) {

    console.error("Notes Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

}

// ==========================================
// Generate Citation
// ==========================================

async function generateCitation(req, res) {

  try {

    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "No paper text received.",
      });
    }

    const prompt = `
You are an academic citation expert.

Read the following research paper carefully.

Generate citations in ALL of the following formats.

------------------------------------------

APA 7th Edition

IEEE

ACS

MLA

Chicago

Harvard

BibTeX

RIS

------------------------------------------

If any information such as DOI, Volume, Issue,
Publisher or Pages is unavailable,
write "Not Available".

Research Paper:

${text}
`;

    const citation = await generateAIResponse(prompt);

    res.json({
      success: true,
      citation,
    });

  } catch (error) {

    console.error("Citation Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

}
// ==========================================
// Generate Literature Review
// ==========================================

async function generateLiteratureReview(req, res) {

  try {

    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "No paper text received.",
      });
    }

    const prompt = `
You are an experienced research scientist.

Read the following research paper carefully.

Write a professional academic literature review.

The review should include the following sections.

------------------------------------------

1. Introduction

2. Background

3. Existing Research

4. Research Gap

5. Proposed Work

6. Methodology Analysis

7. Comparative Discussion

8. Strengths

9. Weaknesses

10. Future Research Directions

11. Conclusion

------------------------------------------

Write in proper academic style suitable for a research paper.

Research Paper:

${text}
`;

    const review = await generateAIResponse(prompt);

    res.json({
      success: true,
      review,
    });

  } catch (error) {

    console.error("Literature Review Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

}

// ==========================================
// Generate Research Gap
// ==========================================

async function generateResearchGap(req, res) {

  try {

    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "No paper text received.",
      });
    }

    const prompt = `
You are an expert research scientist.

Read the following research paper carefully.

Identify the following.

------------------------------------------

Background

Existing Research

Current Challenges

Research Gap

Novelty of the Paper

Limitations

Future Scope

Possible Research Ideas

Suggestions for Future Researchers

------------------------------------------

Return the answer using proper headings and professional academic language.

Research Paper:

${text}
`;

    const gap = await generateAIResponse(prompt);

    res.json({
      success: true,
      gap,
    });

  } catch (error) {

    console.error("Research Gap Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

}
// ==========================================
// Generate PowerPoint Presentation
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
You are an expert presentation designer.

Create a professional PowerPoint presentation
based on the following research paper.

Generate exactly 10 slides.

Use this format ONLY.

Slide 1:
Title:
Content:

Slide 2:
Title:
Content:

...

Slide 10:
Title:
Content:

Research Paper:

${text}
`;

    const presentationText = await generateAIResponse(prompt);

    const pptx = new PptxGenJS();

    pptx.layout = "LAYOUT_WIDE";
    pptx.author = "ResearchGenie";
    pptx.company = "ResearchGenie";
    pptx.subject = "Research Paper Presentation";
    pptx.title = "Research Presentation";

    const slides = presentationText
  .split(/Slide\s+\d+/i)
  .filter(Boolean);

    slides.forEach((slideData) => {

      if (!slideData.trim()) return;

      const slide = pptx.addSlide();

      const lines = slideData.split("\n");

      let title = "Slide";

      let content = "";

      lines.forEach((line) => {

        if (line.startsWith("Title:")) {

          title = line.replace("Title:", "").trim();

        }

        else if (line.startsWith("Content:")) {

          content += line.replace("Content:", "").trim() + "\n";

        }

        else {

          content += line + "\n";

        }

      });

      slide.addText(title, {

        x: 0.5,
        y: 0.3,
        w: 12,
        h: 0.6,

        fontFace: "Arial",
        fontSize: 24,
        bold: true,
        color: "003366",

      });

      slide.addText(content, {

        x: 0.7,
        y: 1.1,
        w: 11.5,
        h: 5.5,

        fontFace: "Calibri",
        fontSize: 18,
        color: "222222",

        breakLine: false,

      });
    });

    // ==========================================
// Save Presentation
// ==========================================

const presentationDir = path.join(__dirname, "..", "presentations");

// Create presentations folder if it doesn't exist
if (!fs.existsSync(presentationDir)) {
  fs.mkdirSync(presentationDir, { recursive: true });
}

const filename = `presentation_${Date.now()}.pptx`;

const filepath = path.join(presentationDir, filename);

console.log("Saving PPT at:");
console.log(filepath);

await pptx.writeFile({
  fileName: filepath,
});

console.log("Saving PPT at:");
console.log(filepath);

console.log("Saved!");
console.log("Exists:", fs.existsSync(filepath));

res.json({
  success: true,
  downloadLink: `${BASE_URL}/presentations/${filename}`,
});

} catch (error) {

  console.error("Presentation Error:", error);

  res.status(500).json({
    success: false,
    message: error.message,
  });

}

}
// ==========================================
// Compare Two Research Papers
// ==========================================

async function comparePapers(req, res) {

  try {

    const { paper1, paper2 } = req.body;

    if (!paper1 || !paper2) {

      return res.status(400).json({
        success: false,
        message: "Both research papers are required.",
      });

    }

    const prompt = `
You are an expert research scientist.

Compare the following two research papers professionally.

Provide the comparison using these headings.

=========================================

Paper 1 Overview

Paper 2 Overview

-----------------------------------------

Research Objectives

-----------------------------------------

Methodology Comparison

-----------------------------------------

Materials Used

-----------------------------------------

Experimental Setup

-----------------------------------------

Datasets Used

-----------------------------------------

Algorithms Used

-----------------------------------------

Results Comparison

-----------------------------------------

Advantages of Paper 1

Advantages of Paper 2

-----------------------------------------

Limitations of Paper 1

Limitations of Paper 2

-----------------------------------------

Research Gap Analysis

-----------------------------------------

Future Scope

-----------------------------------------

Overall Comparison

-----------------------------------------

Recommendation

Mention which paper is better and explain why.

=========================================

Research Paper 1

${paper1}

=========================================

Research Paper 2

${paper2}
`;

    const comparison = await generateAIResponse(prompt);

    res.json({

      success: true,
      comparison,

    });

  }

  catch (error) {

    console.error("Comparison Error:", error);

    res.status(500).json({

      success: false,
      message: error.message,

    });

  }

}

// ==========================================
// Export Controllers
// ==========================================

module.exports = {

  generateSummary,

  chatWithPaper,

  extractPaperInfo,

  generateNotes,

  generateCitation,

  generateLiteratureReview,

  generatePresentation,

  generateResearchGap,

  comparePapers,

};
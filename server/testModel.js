require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

// ==========================================
// Gemini Client
// ==========================================

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// ==========================================
// Test Gemini
// ==========================================

async function testGemini() {

  console.log("======================================");
  console.log("🚀 ResearchGenie Gemini API Test");
  console.log("======================================");

  // Check API Key

  if (!process.env.GEMINI_API_KEY) {

    console.error("❌ GEMINI_API_KEY not found in .env");

    process.exit(1);

  }

  console.log("✅ API Key Loaded");

  try {

    console.log("\nTesting Gemini...\n");

    const response = await ai.models.generateContent({

      model: "gemini-3.1-flash-lite",

      contents: "Say hello in one sentence.",

    });

    const result =
      response.text ||
      response.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response.";

    console.log("======================================");
    console.log("✅ Gemini Working Successfully");
    console.log("======================================");

    console.log(result);

  }

  catch (error) {

    console.log("======================================");
    console.log("❌ Gemini API Error");
    console.log("======================================");

    console.error(error.message);

  }

}

testGemini();
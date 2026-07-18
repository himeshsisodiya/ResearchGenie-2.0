require("dotenv").config();
const connectDB = require("./config/db");

// ==========================================
// Debug Environment Variables
// ==========================================
console.log("Mongo URI =", process.env.MONGO_URI);
console.log("\n======================================");
console.log("🔍 Environment Check");
console.log(
  "GEMINI_API_KEY Loaded:",
  process.env.GEMINI_API_KEY ? "YES ✅" : "NO ❌"
);

if (process.env.GEMINI_API_KEY) {
  console.log(
    "Key Preview:",
    process.env.GEMINI_API_KEY.substring(0, 10) + "..."
  );
}

console.log("PORT:", process.env.PORT || 5000);
console.log("BASE_URL:", process.env.BASE_URL || "Not Set");
console.log("======================================\n");

const express = require("express");
const cors = require("cors");
const path = require("path");

const uploadRoutes = require("./routes/uploadRoutes");
const aiRoutes = require("./routes/aiRoutes");
const pptRoutes = require("./routes/pptRoutes");
const pdfRoutes = require("./routes/pdfRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// ==========================================
// Configuration
// ==========================================

const PORT = process.env.PORT || 5000;

const BASE_URL =
  process.env.BASE_URL ||
  `http://localhost:${PORT}`;

// ==========================================
// Middlewares
// ==========================================

app.use(
  cors({
    origin: "*",
  })
);

app.use(
  express.json({
    limit: "50mb",
  })
);

app.use(
  express.urlencoded({
    extended: true,
    limit: "50mb",
  })
);

// ==========================================
// Home Route
// ==========================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 ResearchGenie Backend Running",
    version: "1.0",
    geminiKeyLoaded: !!process.env.GEMINI_API_KEY,
  });
});

// ==========================================
// Static Files
// ==========================================

app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

app.use(
  "/presentations",
  express.static(path.join(__dirname, "presentations"))
);

app.use(
  "/generatedPDF",
  express.static(path.join(__dirname, "generatedPDF"))
);

// ==========================================
// API Routes
// ==========================================

app.use("/upload", uploadRoutes);
app.use("/ai", aiRoutes);
app.use("/ppt", pptRoutes);
app.use("/pdf", pdfRoutes);
app.use("/auth", authRoutes);

// ==========================================
// 404 Handler
// ==========================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API Route Not Found",
  });
});

// ==========================================
// Global Error Handler
// ==========================================

app.use((err, req, res, next) => {
  console.error("\n========== GLOBAL ERROR ==========");
  console.error(err);
  console.error("==================================\n");

  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

connectDB();
// ==========================================
// Start Server
// ==========================================

app.listen(PORT, () => {
  console.log("\n======================================");
  console.log("🚀 ResearchGenie Backend Started");
  console.log(`🌐 Base URL : ${BASE_URL}`);
  console.log(`📤 Upload API : ${BASE_URL}/upload`);
  console.log(`🤖 AI API : ${BASE_URL}/ai`);
  console.log(`📊 PPT API : ${BASE_URL}/ppt`);
  console.log(`📄 PDF API : ${BASE_URL}/pdf`);
  console.log("======================================\n");
});
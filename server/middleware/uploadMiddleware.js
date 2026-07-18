const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ==========================================
// Create uploads folder if it doesn't exist
// ==========================================

const uploadFolder = path.join(__dirname, "..", "uploads");

if (!fs.existsSync(uploadFolder)) {
  fs.mkdirSync(uploadFolder, {
    recursive: true,
  });
}

// ==========================================
// Storage Configuration
// ==========================================

const storage = multer.diskStorage({

  destination: function (req, file, cb) {

    cb(null, uploadFolder);

  },

  filename: function (req, file, cb) {

    const uniqueName =
      Date.now() + path.extname(file.originalname);

    cb(null, uniqueName);

  },

});

// ==========================================
// Allow Only PDF Files
// ==========================================

function fileFilter(req, file, cb) {

  if (file.mimetype === "application/pdf") {

    cb(null, true);

  }

  else {

    cb(new Error("Only PDF files are allowed."), false);

  }

}

// ==========================================
// Multer Configuration
// ==========================================

const upload = multer({

  storage,

  fileFilter,

  limits: {

    fileSize: 20 * 1024 * 1024, // 20 MB

  },

});

module.exports = upload;